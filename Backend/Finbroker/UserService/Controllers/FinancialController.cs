using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserService.Models;
using UserService.Repositories.Interfaces;

namespace UserService.Controllers
{
    [ApiController]
    [Route("api/financial")]
    [Authorize(Roles = "User")]
    public class FinancialController : ControllerBase
    {
        private readonly IFinancialProfileRepository _repository;

        public FinancialController(IFinancialProfileRepository repository)
        {
            _repository = repository;
        }

        // GET financial info
        [HttpGet]
        public async Task<IActionResult> GetFinancialInfo()
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var profile = await _repository.GetByUserIdAsync(userId);

            if (profile == null)
                return NotFound("Financial profile not found");

            return Ok(profile);
        }

        // CREATE financial info (first time)
        [HttpPost]
        public async Task<IActionResult> CreateFinancialInfo(FinancialProfile profile)
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var existing = await _repository.GetByUserIdAsync(userId);
            if (existing != null)
                return BadRequest("Financial profile already exists");

            profile.UserId = userId;
            await _repository.AddAsync(profile);
            await _repository.SaveChangesAsync();

            return Ok("Financial profile created");
        }

        // UPDATE financial info
        [HttpPut]
        public async Task<IActionResult> UpdateFinancialInfo(FinancialProfile profile)
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var existing = await _repository.GetByUserIdAsync(userId);
            if (existing == null)
                return NotFound("Financial profile not found");

            existing.AnnualIncome = profile.AnnualIncome;
            existing.CurrentOccupation = profile.CurrentOccupation;

            _repository.Update(existing);
            await _repository.SaveChangesAsync();

            return Ok("Financial profile updated");
        }

        // =========================
        // BANK/ADMIN: GET USER FINANCIAL BY USERID
        // =========================
        [HttpGet("user/{userId}")]
        [Authorize(Roles = "Bank,Admin")]
        public async Task<IActionResult> GetFinancialByUserId(int userId)
        {
            var profile = await _repository.GetByUserIdAsync(userId);
            if (profile == null)
                return NotFound("Financial profile not found");

            return Ok(profile);
        }
    }
}
