using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;

namespace ServiceCatalog.Controllers
{
    [ApiController]
    [Route("api/service-categories")]
    [Authorize(Roles = "User,Bank")]
    public class ServiceCategoriesController : ControllerBase
    {
        private readonly ServiceCatalogDbContext _context;

        public ServiceCategoriesController(ServiceCatalogDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var categories = await _context.ServiceCategories.ToListAsync();
            return Ok(categories);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var category = await _context.ServiceCategories
                .FirstOrDefaultAsync(c => c.CategoryId == id);

            if (category == null)
                return NotFound("Category not found");

            return Ok(category);
        }
    }
}
