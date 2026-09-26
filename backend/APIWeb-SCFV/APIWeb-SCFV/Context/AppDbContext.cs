using APIWeb_SCFV.Models;
using Microsoft.EntityFrameworkCore;

namespace APIWeb_SCFV.Context
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {

        }

        public DbSet<Usuario> Usuarios { get; set; }
    }
}
