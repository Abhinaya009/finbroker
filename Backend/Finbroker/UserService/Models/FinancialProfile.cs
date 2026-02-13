using System.ComponentModel.DataAnnotations;

namespace UserService.Models
{
    public class FinancialProfile
    {
        [Key]
        public int FinancialId { get; set; }

        public int UserId { get; set; } // for particular user

        public decimal AnnualIncome { get; set; }

        public string CurrentOccupation { get; set; }

        //Preferences logic needs to be added

    }
}
