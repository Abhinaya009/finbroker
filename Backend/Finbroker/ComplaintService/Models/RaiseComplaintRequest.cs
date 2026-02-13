using System.ComponentModel.DataAnnotations;

namespace ComplaintService.Models
{
    public class RaiseComplaintRequest
    {
        [Required]
        public int BankServiceId { get; set; }

        [Required]
        public string ServiceName { get; set; } = null!;

        [Required]
        public int BankId { get; set; }

        [Required]
        public string BankName { get; set; } = null!;

        [Required]
        public string Category { get; set; } = null!;

        [Required]
        public string Description { get; set; } = null!;
    }
}
