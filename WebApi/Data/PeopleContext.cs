using Microsoft.EntityFrameworkCore;
using PeopleApi.Models;
using System.Collections.Generic;

namespace PeopleApi.Data
{
    public class PeopleContext : DbContext
    {
        public PeopleContext(DbContextOptions<PeopleContext> options) : base(options) { }

        public DbSet<Person> Person { get; set; }
    }
}
