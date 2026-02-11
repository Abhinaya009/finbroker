using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserService.Models;
using UserService.Repositories.Interfaces;

namespace UserService.Controllers
{
    [ApiController]
    [Route("api/kyc")]
    public class KycController : ControllerBase
    {
        private readonly IKycRepository _kycRepository;

        public KycController(IKycRepository kycRepository)
        {
            _kycRepository = kycRepository;
        }

        // =========================
        // USER: GET KYC STATUS
        // =========================
        [HttpGet]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> GetKycStatus()
        {
            int userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var kyc = await _kycRepository.GetByUserIdAsync(userId);
            if (kyc == null)
                return NotFound("KYC not submitted");

            return Ok(kyc);
        }

        // =========================
        // USER: SUBMIT KYC
        // =========================
        [HttpPost]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> SubmitKyc(KycDocument document)
        {
            int userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var existing = await _kycRepository.GetByUserIdAsync(userId);
            if (existing != null)
                return BadRequest("KYC already submitted");

            document.UserId = userId;
            document.Status = "Pending";
            document.UploadedAt = DateTime.UtcNow;

            await _kycRepository.AddAsync(document);
            await _kycRepository.SaveChangesAsync();

            return Ok("KYC submitted successfully");
        }

        // =========================
        // ADMIN: APPROVE / REJECT KYC
        // =========================
        [HttpPut("{userId}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateKycStatus(
            int userId,
            [FromBody] string status)
        {
            var kyc = await _kycRepository.GetByUserIdAsync(userId);
            if (kyc == null)
                return NotFound("KYC record not found");

            kyc.Status = status; // Approved / Rejected
            _kycRepository.Update(kyc);
            await _kycRepository.SaveChangesAsync();

            return Ok("KYC status updated");
        }
    }
}
