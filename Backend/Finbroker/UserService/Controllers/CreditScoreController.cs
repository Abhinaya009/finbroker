using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using UserService.Data;

namespace UserService.Controllers
{
    [ApiController]
    [Route("api/credit-score")]
    public class CreditScoreController : ControllerBase
    {
        private readonly UserDbContext _context;

        public CreditScoreController(UserDbContext context)
        {
            _context = context;
        }

        // =========================
        // USER: GET MY CREDIT SCORE
        // =========================
        [HttpGet]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> GetMyCreditScore()
        {
            int userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var score = await _context.CreditScores
                .Where(c => c.UserId == userId)
                .OrderByDescending(c => c.RetrievedAt)
                .FirstOrDefaultAsync();

            if (score == null)
                return NotFound("Credit score not available. Complete KYC verification first.");

            return Ok(score);
        }

        // =========================
        // BANK/ADMIN: GET USER CREDIT SCORE BY USERID
        // =========================
        [HttpGet("user/{userId}")]
        [Authorize(Roles = "Bank,Admin")]
        public async Task<IActionResult> GetCreditScoreByUserId(int userId)
        {
            var score = await _context.CreditScores
                .Where(c => c.UserId == userId)
                .OrderByDescending(c => c.RetrievedAt)
                .FirstOrDefaultAsync();

            if (score == null)
                return NotFound("Credit score not available");

            return Ok(score);
        }
    }
}
