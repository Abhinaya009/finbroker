using BankService.Models;
using BankService.Repositories.Interfaces;
using BankService.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BankService.Controllers
{
    [ApiController]
    [Route("api/bank")]
    public class BankController : ControllerBase
    {
        private readonly IBankRepository _bankRepository;
        private readonly JwtService _jwtService;
        public BankController(IBankRepository bankRepository, JwtService jwtService)
        {
            _bankRepository = bankRepository;
            _jwtService = jwtService;
        }

        // =========================
        // BANK REGISTRATION
        // =========================
        [HttpPost("register")]
        public async Task<IActionResult> Register(Bank bank)
        {
            var existingBank = await _bankRepository.GetByEmailAsync(bank.ContactEmail);
            if (existingBank != null)
                return BadRequest("Bank already registered with this email");

            bank.PasswordHash = BCrypt.Net.BCrypt.HashPassword(bank.PasswordHash);
            bank.Status = "Pending";
            bank.IsActive = false;
            bank.CreatedAt = DateTime.UtcNow;

            await _bankRepository.AddAsync(bank);
            await _bankRepository.SaveChangesAsync();

            return Ok("Bank registered successfully. Waiting for admin approval.");
        }

        // =========================
        // BANK LOGIN
        // =========================
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] BankLoginRequest request)
        {
            var bank = await _bankRepository.GetByEmailAsync(request.Email);
            if (bank == null)
                return Unauthorized("Invalid credentials");

            var passwordValid = BCrypt.Net.BCrypt.Verify(request.Password, bank.PasswordHash);
            if (!passwordValid)
                return Unauthorized("Invalid credentials");

            if (bank.Status == "Pending")
                return Unauthorized("Your bank registration is pending admin approval.");

            if (bank.Status == "Rejected")
                return Unauthorized("Your bank registration was rejected.");

            if (!bank.IsActive)
                return Unauthorized("Your bank account is inactive.");

            var token = _jwtService.GenerateToken(bank);

            return Ok(new
            {
                message = "Login successful",
                token = token
            });

        }
        // =========================
        // ADMIN APPROVE BANK will be called from the admin endpoint
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpPut("approve/{id}")]
        public async Task<IActionResult> Approve(int id)
        {
            var bank = await _bankRepository.GetByIdAsync(id);

            if (bank == null)
                return NotFound("Bank not found");

            bank.Status = "Approved";
            bank.IsActive = true;

            await _bankRepository.SaveChangesAsync();

            return Ok("Bank approved successfully.");
        }
        // =========================
        // ADMIN REJECT BANK
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpPut("reject/{id}")]
        public async Task<IActionResult> Reject(int id)
        {
            var bank = await _bankRepository.GetByIdAsync(id);

            if (bank == null)
                return NotFound("Bank not found");

            bank.Status = "Rejected";
            bank.IsActive = false;

            await _bankRepository.SaveChangesAsync();

            return Ok("Bank rejected.");
        }
        // =========================
        // ADMIN: GET ALL ONBOARDED BANKS
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("onboarded")]
        public async Task<IActionResult> GetOnboardedBanks()
        {
            var banks = await _bankRepository.GetAllAsync();

            var onboardedBanks = banks
                .Where(b => b.Status == "Approved" && b.IsActive)
                .Select(b => new
                {
                    b.BankId,
                    b.Name,
                    b.LicenseNumber,
                    b.ContactEmail,
                    b.CreatedAt
                });

            return Ok(onboardedBanks);
        }

        // =========================
        // ADMIN: GET PENDING BANKS
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("pending")]
        public async Task<IActionResult> GetPendingBanks()
        {
            var banks = await _bankRepository.GetAllAsync();

            var pending = banks
                .Where(b => b.Status == "Pending")
                .Select(b => new
                {
                    b.BankId,
                    b.Name,
                    b.LicenseNumber,
                    b.ContactEmail,
                    b.CreatedAt
                });

            return Ok(pending);
        }

        // =========================
        // ADMIN: GET APPROVED BANKS
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("approved")]
        public async Task<IActionResult> GetApprovedBanks()
        {
            var banks = await _bankRepository.GetAllAsync();

            var approved = banks
                .Where(b => b.Status == "Approved")
                .Select(b => new
                {
                    b.BankId,
                    b.Name,
                    b.LicenseNumber,
                    b.ContactEmail,
                    b.CreatedAt
                });

            return Ok(approved);
        }

        // =========================
        // ADMIN: GET REJECTED BANKS
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("rejected")]
        public async Task<IActionResult> GetRejectedBanks()
        {
            var banks = await _bankRepository.GetAllAsync();

            var rejected = banks
                .Where(b => b.Status == "Rejected")
                .Select(b => new
                {
                    b.BankId,
                    b.Name,
                    b.LicenseNumber,
                    b.ContactEmail,
                    b.CreatedAt
                });

            return Ok(rejected);
        }

        // =========================
        // BANK: GET MY PROFILE
        // =========================
        [Authorize(Roles = "Bank")]
        [HttpGet("profile")]
        public async Task<IActionResult> GetProfile()
        {
            int bankId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var bank = await _bankRepository.GetByIdAsync(bankId);
            if (bank == null)
                return NotFound("Bank not found");

            return Ok(new
            {
                bank.BankId,
                bank.Name,
                bank.LicenseNumber,
                bank.ContactEmail,
                bank.Status,
                bank.IsActive,
                bank.CreatedAt
            });
        }

        // =========================
        // BANK: CHANGE PASSWORD
        // =========================
        [Authorize(Roles = "Bank")]
        [HttpPut("change-password")]
        public async Task<IActionResult> ChangePassword([FromBody] BankChangePasswordRequest request)
        {
            int bankId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var bank = await _bankRepository.GetByIdAsync(bankId);
            if (bank == null)
                return NotFound("Bank not found");

            var isValid = BCrypt.Net.BCrypt.Verify(request.CurrentPassword, bank.PasswordHash);
            if (!isValid)
                return BadRequest("Current password is incorrect");

            bank.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
            await _bankRepository.SaveChangesAsync();

            return Ok("Password changed successfully");
        }

    }
}
