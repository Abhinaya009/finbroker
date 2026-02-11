using AdminService.Data;
using AdminService.Models;
using AdminService.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AdminService.Controllers
{
    [ApiController]
    [Route("api/admin")]
    public class AdminController : ControllerBase
    {
        private readonly AdminDbContext _context;
        private readonly JwtService _jwtService;

        public AdminController(AdminDbContext context, JwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }

        // =========================
        // ADMIN REGISTER
        // =========================
        [HttpPost("register")]
        public async Task<IActionResult> Register(Admin admin)
        {
            var existingAdmin = await _context.Admins
                .FirstOrDefaultAsync(a => a.Email == admin.Email);

            if (existingAdmin != null)
                return BadRequest("Admin already exists");

            admin.PasswordHash = BCrypt.Net.BCrypt.HashPassword(admin.PasswordHash);
            admin.IsActive = true;
            admin.CreatedAt = DateTime.UtcNow;

            await _context.Admins.AddAsync(admin);
            await _context.SaveChangesAsync();

            return Ok("Admin registered successfully");
        }

        // =========================
        // ADMIN LOGIN (JWT GENERATED HERE)
        // =========================
        [HttpPost("login")]
        public async Task<IActionResult> Login(AdminLogin admin)
        {
            var existingAdmin = await _context.Admins
                .FirstOrDefaultAsync(a => a.Email == admin.Email);

            if (existingAdmin == null)
                return Unauthorized("Invalid credentials");

            if (!existingAdmin.IsActive)
                return Unauthorized("Admin account is inactive");

            var isValid = BCrypt.Net.BCrypt.Verify(
                admin.Password,
                existingAdmin.PasswordHash
            );

            if (!isValid)
                return Unauthorized("Invalid credentials");

            var token = _jwtService.GenerateToken(existingAdmin);

            return Ok(new
            {
                token
            });
        }

    }
}
