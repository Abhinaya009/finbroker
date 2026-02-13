using System.ComponentModel.DataAnnotations;

namespace ComplaintService.Models
{
    public class Complaint
    {
        [Key]
        public int ComplaintId { get; set; }

        public int UserId { get; set; }
        public string UserFullName { get; set; } = null!;
        public string UserEmail { get; set; } = null!;

        public int BankServiceId { get; set; }
        public string ServiceName { get; set; } = null!;
        public int BankId { get; set; }
        public string BankName { get; set; } = null!;

        [Required]
        public string Category { get; set; } = null!;

        [Required]
        public string Description { get; set; } = null!;

        public string Status { get; set; } = "Open"; // Open / Resolved

        public string? BankResponse { get; set; }
        public DateTime? RespondedAt { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
