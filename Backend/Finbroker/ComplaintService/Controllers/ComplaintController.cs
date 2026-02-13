using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using ComplaintService.Data;
using ComplaintService.Models;

namespace ComplaintService.Controllers
{
    [ApiController]
    [Route("api/complaints")]
    public class ComplaintController : ControllerBase
    {
        private readonly ComplaintDbContext _context;

        public ComplaintController(ComplaintDbContext context)
        {
            _context = context;
        }

        // =========================
        // USER: RAISE COMPLAINT
        // =========================
        [HttpPost]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> RaiseComplaint([FromBody] RaiseComplaintRequest request)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            var userName = User.FindFirstValue(ClaimTypes.Name) ?? "";
            var userEmail = User.FindFirstValue(ClaimTypes.Email) ?? "";

            var complaint = new Complaint
            {
                UserId = userId,
                UserFullName = userName,
                UserEmail = userEmail,
                BankServiceId = request.BankServiceId,
                ServiceName = request.ServiceName,
                BankId = request.BankId,
                BankName = request.BankName,
                Category = request.Category,
                Description = request.Description,
                Status = "Open",
                CreatedAt = DateTime.UtcNow,
            };

            await _context.Complaints.AddAsync(complaint);
            await _context.SaveChangesAsync();

            return Ok("Complaint raised successfully");
        }

        // =========================
        // USER: GET MY COMPLAINTS
        // =========================
        [HttpGet("my")]
        [Authorize(Roles = "User")]
        public async Task<IActionResult> GetMyComplaints()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var complaints = await _context.Complaints
                .Where(c => c.UserId == userId)
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();

            return Ok(complaints);
        }

        // =========================
        // BANK: GET COMPLAINTS FOR MY SERVICES
        // =========================
        [HttpGet("bank")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> GetBankComplaints()
        {
            var bankId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var complaints = await _context.Complaints
                .Where(c => c.BankId == bankId)
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();

            return Ok(complaints);
        }

        // =========================
        // BANK: RESPOND TO COMPLAINT (ONE-TIME)
        // =========================
        [HttpPut("{id}/respond")]
        [Authorize(Roles = "Bank")]
        public async Task<IActionResult> Respond(int id, [FromBody] BankRespondRequest request)
        {
            var bankId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var complaint = await _context.Complaints.FindAsync(id);
            if (complaint == null)
                return NotFound("Complaint not found");

            if (complaint.BankId != bankId)
                return Forbid("You can only respond to your own complaints");

            if (complaint.BankResponse != null)
                return BadRequest("Already responded to this complaint");

            complaint.BankResponse = request.Response;
            complaint.Status = "Resolved";
            complaint.RespondedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok("Response submitted successfully");
        }

        // =========================
        // ADMIN: GET ALL COMPLAINTS (READ-ONLY)
        // =========================
        [HttpGet("all")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllComplaints()
        {
            var complaints = await _context.Complaints
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();

            return Ok(complaints);
        }
    }
}
