using System.ComponentModel.DataAnnotations;

namespace ServiceCatalog.Models
{
    public class ServiceCategory
    {
        [Key]
        public int CategoryId { get; set; }
        [Required]
        public string Name { get; set; } = null!;
    }
}
//admin will add
