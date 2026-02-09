using System.ComponentModel.DataAnnotations;

namespace ServiceCatalog.Models
{
    public class BankService
    {
        [Key]
        public int BankServiceId { get; set; }
        public int BankId { get; set; } //reference from bank
        [Required]
        public string BankName { get; set; } = null!;
        public int ServiceTypeId { get; set; } // reference
        public string Title { get; set; } = null!;
        public decimal InterestRate { get; set; }
        public int MinCibil { get; set; }
        public string Perks { get; set; } = null!;
        public string Terms { get; set; } = null!;
        public bool IsActive { get; set; }
    }
}
