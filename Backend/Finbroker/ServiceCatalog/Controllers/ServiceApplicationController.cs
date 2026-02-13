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

        // =========================
        // USER APPLY FOR SERVICE
        // =========================
        [HttpPost("apply/{bankServiceId}")]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> Apply(int bankServiceId)
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var bankService = await _bankServiceRepository.GetByIdAsync(bankServiceId);
            if (bankService == null)
                return NotFound("Bank service not found");

            var application = new ServiceApplication
            {
                UserId = userId,
                UserFullName = User.FindFirst(ClaimTypes.Name)!.Value,
                UserEmail = User.FindFirst(ClaimTypes.Email)!.Value,
                UserPhoneNumber = User.FindFirst(ClaimTypes.MobilePhone)!.Value,

                BankServiceId = bankServiceId,
                BankId = bankService.BankId,

                ServiceStatus = "Submitted",
                AppliedAt = DateTime.UtcNow
            };

            await _repository.AddAsync(application);
            await _repository.SaveChangesAsync();

            return Ok("Application submitted");
        }

        // =========================
        // USER VIEW THEIR APPLICATIONS
        // =========================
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

        // =========================
        // BANK VIEW APPLICATIONS
        // =========================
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

        // =========================
        // BANK APPROVE / REJECT APPLICATION
        // =========================
        [HttpPut("{applicationId}/status")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> UpdateApplicationStatus(
            int applicationId,
            [FromBody] string status)
        {
            if (status != "Approved" && status != "Rejected")
                return BadRequest("Status must be Approved or Rejected");

            var bankId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var application = await _repository.GetByIdAsync(applicationId);
            if (application == null)
                return NotFound("Application not found");

            // 🔐 Security check
            if (application.BankId != bankId)
                return Forbid("You are not allowed to update this application");

            application.ServiceStatus = status;
            application.ApprovedAt = DateTime.UtcNow;

            _repository.Update(application);
            await _repository.SaveChangesAsync();

            return Ok($"Application {status.ToLower()} successfully");
        }
    }
}
