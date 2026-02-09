using System.ComponentModel.DataAnnotations;
namespace BankService.Models
{
    public class BankLoginRequest
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }
}

