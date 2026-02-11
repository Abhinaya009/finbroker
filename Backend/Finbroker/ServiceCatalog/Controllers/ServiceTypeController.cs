using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;
using ServiceCatalog.Models;

namespace ServiceCatalog.Controllers
{
    [ApiController]
    [Route("api/service-types")]
    public class ServiceTypesController : ControllerBase
    {
        private readonly ServiceCatalogDbContext _context;

        public ServiceTypesController(ServiceCatalogDbContext context)
        {
            _context = context;
        }

        // =========================
        // USER / BANK: READ SERVICE TYPES
        // =========================
        [HttpGet]
        [Authorize(Roles = "User,Bank")]
        public async Task<IActionResult> GetAll()
        {
            var types = await _context.ServiceTypes.ToListAsync();
            return Ok(types);
        }

        [HttpGet("by-category/{categoryId}")]
        [Authorize(Roles = "User,Bank")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            var types = await _context.ServiceTypes
                .Where(t => t.CategoryId == categoryId)
                .ToListAsync();

            return Ok(types);
        }

        // =========================
        // ADMIN: ADD SERVICE TYPE
        // =========================
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create(ServiceType type)
        {
            await _context.ServiceTypes.AddAsync(type);
            await _context.SaveChangesAsync();

            return Ok("Service type created successfully");
        }
    }
}
