using System.ComponentModel.DataAnnotations;

namespace PeopleApi.Models
{
    public class Person
    {
        public int Id { get; set; }

        [Required]
        public string LastName { get; set; }

        [Required]
        public string FirstName { get; set; }

        public string? Address { get; set; }
    }
}
