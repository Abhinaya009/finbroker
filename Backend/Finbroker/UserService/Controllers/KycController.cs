using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserService.Data;
using UserService.Models;
using UserService.Repositories.Interfaces;

namespace UserService.Controllers
{
    [ApiController]
    [Route("api/kyc")]
    public class KycController : ControllerBase
    {
        private readonly IKycRepository _kycRepository;
        private readonly UserDbContext _context;

        public KycController(IKycRepository kycRepository, UserDbContext context)
        {
            _kycRepository = kycRepository;
            _context = context;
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
        // ADMIN: GET PENDING KYC
        // =========================
        [HttpGet("pending")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetPendingKyc()
        {
            var all = await _kycRepository.GetAllAsync();
            var pending = all.Where(k => k.Status == "Pending");
            return Ok(pending);
        }

        // =========================
        // ADMIN: GET APPROVED KYC
        // =========================
        [HttpGet("approved")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetApprovedKyc()
        {
            var all = await _kycRepository.GetAllAsync();
            var approved = all.Where(k => k.Status == "Approved");
            return Ok(approved);
        }

        // =========================
        // ADMIN: GET REJECTED KYC
        // =========================
        [HttpGet("rejected")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetRejectedKyc()
        {
            var all = await _kycRepository.GetAllAsync();
            var rejected = all.Where(k => k.Status == "Rejected");
            return Ok(rejected);
        }

        // =========================
        // BANK/ADMIN: GET KYC BY USERID
        // =========================
        [HttpGet("user/{userId}")]
        [Authorize(Roles = "Bank,Admin")]
        public async Task<IActionResult> GetKycByUserId(int userId)
        {
            var kyc = await _kycRepository.GetByUserIdAsync(userId);
            if (kyc == null)
                return NotFound("KYC not submitted");

            return Ok(kyc);
        }

        // =========================
        // ADMIN: APPROVE / REJECT KYC
        // =========================
        [HttpPut("{userId}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateKycStatus(
            int userId,
            [FromBody] KycUpdateRequest request)
        {
            var kyc = await _kycRepository.GetByUserIdAsync(userId);
            if (kyc == null)
                return NotFound("KYC record not found");

            if (request.IsApproved)
            {
                kyc.Status = "Approved";

                // Generate dummy CIBIL score between 300-900
                var random = new Random();
                var cibilScore = new CreditScore
                {
                    UserId = userId,
                    Score = random.Next(300, 901),
                    RetrievedAt = DateTime.UtcNow
                };
                await _context.CreditScores.AddAsync(cibilScore);
            }
            else
            {
                kyc.Status = "Rejected";
            }

            _kycRepository.Update(kyc);
            await _kycRepository.SaveChangesAsync();

            return Ok($"KYC {kyc.Status.ToLower()} successfully");
        }
    }
}
