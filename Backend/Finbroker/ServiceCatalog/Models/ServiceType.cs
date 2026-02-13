using System.ComponentModel.DataAnnotations;

namespace ServiceCatalog.Models
{
    public class ServiceType
    {
        [Key]
        public int ServiceTypeId { get; set; }
        public int CategoryId { get; set; }
        public string Name { get; set; } = null!;
    }
}
//admin will add