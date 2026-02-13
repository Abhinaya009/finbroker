using BCrypt.Net;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserService.Models;
using UserService.Repositories.Interfaces;
using UserService.Services;

namespace UserService.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly IUserRepository _userRepository;
        private readonly JwtTokenService _jwtTokenService;

        public AuthController(
            IUserRepository userRepository,
            JwtTokenService jwtTokenService)
        {
            _userRepository = userRepository;
            _jwtTokenService = jwtTokenService;
        }

        // =========================
        // USER REGISTER (PUBLIC)
        // =========================
        [HttpPost("register")]
        public async Task<IActionResult> Register(User user)
        {
            var existingUser = await _userRepository.GetByEmailAsync(user.Email);
            if (existingUser != null)
                return BadRequest("User already exists");

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(user.PasswordHash);
            user.IsActive = true;
            user.CreatedAT = DateTime.UtcNow;

            await _userRepository.AddUserAsync(user);
            await _userRepository.SaveChangesAsync();

            var token = _jwtTokenService.GenerateToken(user);

            return Ok(new
            {
                message = "User registered successfully",
                token
            });
        }

        // =========================
        // USER LOGIN (PUBLIC)
        // =========================
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email);
            if (user == null)
                return Unauthorized("Invalid credentials");

            var isValid = BCrypt.Net.BCrypt.Verify(
                request.Password,
                user.PasswordHash
            );

            if (!isValid)
                return Unauthorized("Invalid credentials");

            var token = _jwtTokenService.GenerateToken(user);

            return Ok(new
            {
                message = "Login successful",
                token
            });
        }

        // =========================
        // USER UPDATE PROFILE
        // =========================
        [Authorize(Roles = "User")]
        [HttpPut("update-profile")]
        public async Task<IActionResult> UpdateProfile(User updatedUser)
        {
            int userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var existingUser = await _userRepository.GetByIdAsync(userId);
            if (existingUser == null)
                return NotFound("User not found");

            // NOTE: Update logic to be refined later
            _userRepository.UpdateUser(updatedUser);

            var saved = await _userRepository.SaveChangesAsync();
            if (!saved)
                return StatusCode(500, "Failed to update profile");

            return Ok("Profile updated successfully");
        }

        // =========================
        // ADMIN: GET ALL USERS
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userRepository.GetAllAsync();
            return Ok(users);
        }

        // =========================
        // BANK/ADMIN: GET USER BY ID
        // =========================
        [Authorize(Roles = "Bank,Admin")]
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetUserById(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                return NotFound("User not found");

            return Ok(new
            {
                user.UserId,
                user.FullName,
                user.Email,
                user.PhoneNumber,
                user.Gender,
                user.IsActive,
                user.CreatedAT
            });
        }

        // =========================
        // USER: CHANGE PASSWORD
        // =========================
        [Authorize(Roles = "User")]
        [HttpPut("change-password")]
        public async Task<IActionResult> ChangePassword([FromBody] UserChangePasswordRequest request)
        {
            int userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );

            var existingUser = await _userRepository.GetByIdAsync(userId);
            if (existingUser == null)
                return NotFound("User not found");

            var isValid = BCrypt.Net.BCrypt.Verify(request.CurrentPassword, existingUser.PasswordHash);
            if (!isValid)
                return BadRequest("Current password is incorrect");

            existingUser.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
            _userRepository.UpdateUser(existingUser);
            await _userRepository.SaveChangesAsync();

            return Ok("Password changed successfully");
        }
    }
}
