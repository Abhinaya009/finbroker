using System.ComponentModel.DataAnnotations;

namespace UserService.Models
{
    public class CreditScore
    {
        [Key]
        public int CreditScoreId { get; set; }

        public int UserId { get; set; }

        [Range(300, 900)]
        public int Score { get; set; }

        public DateTime RetrievedAt { get; set; } = DateTime.UtcNow;
    }
}
