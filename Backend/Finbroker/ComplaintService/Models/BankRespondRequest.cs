using System.ComponentModel.DataAnnotations;

namespace ComplaintService.Models
{
    public class BankRespondRequest
    {
        [Required]
        public string Response { get; set; } = null!;
    }
}
