using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;
using ServiceCatalog.Models;

namespace ServiceCatalog.Controllers
{
    [ApiController]
    [Route("api/service-categories")]
    public class ServiceCategoriesController : ControllerBase
    {
        private readonly ServiceCatalogDbContext _context;

        public ServiceCategoriesController(ServiceCatalogDbContext context)
        {
            _context = context;
        }

        // =========================
        // USER / BANK: READ CATEGORIES
        // =========================
        [HttpGet]
        [Authorize(Roles = "User,Bank")]
        public async Task<IActionResult> GetAll()
        {
            var categories = await _context.ServiceCategories.ToListAsync();
            return Ok(categories);
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "User,Bank")]
        public async Task<IActionResult> GetById(int id)
        {
            var category = await _context.ServiceCategories
                .FirstOrDefaultAsync(c => c.CategoryId == id);

            if (category == null)
                return NotFound("Category not found");

            return Ok(category);
        }

        // =========================
        // ADMIN: ADD CATEGORY
        // =========================
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create(ServiceCategory category)
        {
            await _context.ServiceCategories.AddAsync(category);
            await _context.SaveChangesAsync();

            return Ok("Service category created successfully");
        }
    }
}
