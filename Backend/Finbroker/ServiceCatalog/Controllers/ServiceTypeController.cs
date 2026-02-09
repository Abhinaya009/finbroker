using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceCatalog.Data;

namespace ServiceCatalog.Controllers
{
    [ApiController]
    [Route("api/service-types")]
    [Authorize(Roles = "User,Bank")]
    public class ServiceTypesController : ControllerBase
    {
        private readonly ServiceCatalogDbContext _context;

        public ServiceTypesController(ServiceCatalogDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var types = await _context.ServiceTypes.ToListAsync();
            return Ok(types);
        }

        [HttpGet("by-category/{categoryId}")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            var types = await _context.ServiceTypes
                .Where(t => t.CategoryId == categoryId)
                .ToListAsync();

            return Ok(types);
        }
    }
}
