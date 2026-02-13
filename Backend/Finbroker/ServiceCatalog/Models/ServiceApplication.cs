using System.ComponentModel.DataAnnotations;

namespace ServiceCatalog.Models
{
    public class ServiceApplication
    {
        [Key]
        public int ApplicationId { get; set; }

        // Identity references
        public int UserId { get; set; }
        public int BankServiceId { get; set; }
        public int BankId { get; set; }

        // User snapshot (from JWT at apply time)
        public string UserFullName { get; set; } = null!;
        public string UserEmail { get; set; } = null!;
        public string UserPhoneNumber { get; set; } = null!;

        // Application lifecycle
        public string ServiceStatus { get; set; } = null!;
        // Submitted / Active / Rejected / Closed

        public DateTime AppliedAt { get; set; }
        public DateTime? ApprovedAt { get; set; }
    }
}
