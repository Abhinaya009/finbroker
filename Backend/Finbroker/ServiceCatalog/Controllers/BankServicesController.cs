using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ServiceCatalog.Models;
using ServiceCatalog.Repositories.Interfaces;
using System.Security.Claims;

namespace ServiceCatalog.Controllers
{
    [ApiController]
    [Route("api/bank-services")]
    public class BankServicesController : ControllerBase
    {
        private readonly IBankServiceRepository _repository;

        public BankServicesController(IBankServiceRepository repository)
        {
            _repository = repository;
        }

        // MARKETPLACE (Public -- anyone can browse)
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAll()
        {
            var services = await _repository.GetAllAsync();
            return Ok(services);
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "User,Bank,Admin")]
        public async Task<IActionResult> GetById(int id)
        {
            var service = await _repository.GetByIdAsync(id);
            if (service == null)
                return NotFound("Service not found");

            return Ok(service);
        }

        // GET all services offered by a specific bank
        [HttpGet("bank/{bankId}")]
        [Authorize(Roles = "User,Bank,Admin")]
        public async Task<IActionResult> GetByBankId(int bankId)
        {
            var services = await _repository.GetByBankIdAsync(bankId);
            return Ok(services);
        }

        // BANK ONLY
        [HttpGet("my-services")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> GetMyServices()
        {
            var bankId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var services = await _repository.GetByBankIdAsync(bankId);
            return Ok(services);
        }

        [HttpPost]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> Create(BankService service)
        {
            var bankId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var bankName = User.FindFirst("bankName")!.Value;

            service.BankId = bankId;
            service.BankName = bankName;
            service.IsActive = true;

            await _repository.AddAsync(service);
            await _repository.SaveChangesAsync();

            return Ok("Bank service created successfully");
        }

        // =========================
        // BANK: UPDATE OWN SERVICE
        // =========================
        [HttpPut("{id}")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> Update(int id, BankService updated)
        {
            var bankId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var existing = await _repository.GetByIdAsync(id);
            if (existing == null)
                return NotFound("Service not found");

            if (existing.BankId != bankId)
                return Forbid("You can only update your own services");

            existing.Title = updated.Title;
            existing.InterestRate = updated.InterestRate;
            existing.MinCibil = updated.MinCibil;
            existing.Perks = updated.Perks;
            existing.Terms = updated.Terms;
            existing.IsActive = updated.IsActive;

            _repository.Update(existing);
            await _repository.SaveChangesAsync();

            return Ok("Service updated successfully");
        }

        // =========================
        // BANK: DELETE OWN SERVICE
        // =========================
        [HttpDelete("{id}")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> Delete(int id)
        {
            var bankId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var existing = await _repository.GetByIdAsync(id);
            if (existing == null)
                return NotFound("Service not found");

            if (existing.BankId != bankId)
                return Forbid("You can only delete your own services");

            _repository.Delete(existing);
            await _repository.SaveChangesAsync();

            return Ok("Service deleted successfully");
        }
    }
}
