using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ServiceCatalog.Models;
using ServiceCatalog.Repositories.Interfaces;
using System.Security.Claims;

namespace ServiceCatalog.Controllers
{
    [ApiController]
    [Route("api/service-applications")]
    public class ServiceApplicationsController : ControllerBase
    {
        private readonly IServiceApplicationRepository _repository;
        private readonly IBankServiceRepository _bankServiceRepository;

        public ServiceApplicationsController(
            IServiceApplicationRepository repository,
            IBankServiceRepository bankServiceRepository)
        {
            _repository = repository;
            _bankServiceRepository = bankServiceRepository;
        }

        // USER APPLY
        [HttpPost("apply/{bankServiceId}")]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> Apply(int bankServiceId)
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var application = new ServiceApplication
            {
                UserId = userId,
                UserFullName = User.FindFirst(ClaimTypes.Name)!.Value,
                UserEmail = User.FindFirst(ClaimTypes.Email)!.Value,
                UserPhoneNumber = User.FindFirst(ClaimTypes.MobilePhone)!.Value,
                BankServiceId = bankServiceId,
                ServiceStatus = "Submitted",
                AppliedAt = DateTime.UtcNow
            };

            await _repository.AddAsync(application);
            await _repository.SaveChangesAsync();

            return Ok("Application submitted");
        }

        // USER VIEW
        [HttpGet("my")]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> GetMyApplications()
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var apps = await _repository.GetByUserIdAsync(userId);
            return Ok(apps);
        }

        // BANK VIEW
        [HttpGet("bank")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> GetBankApplications()
        {
            var bankId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var apps = await _repository.GetByBankIdAsync(bankId);
            return Ok(apps);
        }
    }
}
