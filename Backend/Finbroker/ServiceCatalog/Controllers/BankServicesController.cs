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

        // MARKETPLACE (User OR Bank)
        [HttpGet]
        [Authorize(Roles = "User,Bank")]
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
    }
}
