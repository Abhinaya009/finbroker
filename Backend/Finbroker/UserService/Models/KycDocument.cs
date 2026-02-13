using System.ComponentModel.DataAnnotations;
 
namespace UserService.Models
{
    public class KycDocument
    {
        [Key]

        public int KycId { get; set; }
 
        public int UserId { get; set; } //reference
 
        public string DocumentType { get; set; }
 
        public string DocumentNumber { get; set; }
 
        [Required]

        //public string ImageUrl { get; set; }
 
        public string Status { get; set; } = "Pending"; // Pending / Approved / Rejected
 
        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;

    }

}

 