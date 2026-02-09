using BCrypt.Net;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserService.Models;
using UserService.Repositories.Interfaces;
using UserService.Services;
//NOTE: UPDATE FEATURE NEEDS IMPROVEMENT OR CHANGES TO BE DONE LATER.
namespace UserService.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly IUserRepository _userRepository;
        private readonly JwtTokenService _jwtTokenService;

        public AuthController(IUserRepository userRepository,JwtTokenService jwtTokenService)
        {
            _userRepository = userRepository;
            _jwtTokenService = jwtTokenService;
        }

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


        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email);
            if (user == null)
                return Unauthorized("Invalid credentials");

            var isValid = BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash);
            if (!isValid)
                return Unauthorized("Invalid credentials");

            var token = _jwtTokenService.GenerateToken(user);

            return Ok(new
            {
                message = "Login successful",
                token
            });
        }
        [Authorize]
        [HttpPut("update-profile")]
        public async Task<IActionResult> UpdateProfile(User updatedUser)
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var existingUser = await _userRepository.GetByIdAsync(userId);
            if (existingUser == null)
                return NotFound("User not found");

            //existingUser.FullName = updatedUser.FullName;
            //existingUser.PhoneNumber = updatedUser.PhoneNumber;
            //existingUser.Gender = updatedUser.Gender;

            // ✅ repository update
            _userRepository.UpdateUser(updatedUser);

            var saved = await _userRepository.SaveChangesAsync();
            if (!saved)
                return StatusCode(500, "Failed to update profile");

            return Ok("Profile updated successfully");
        }



    }
}
