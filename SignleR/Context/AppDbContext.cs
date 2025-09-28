using Microsoft.EntityFrameworkCore;
using SignleR.Models;

namespace SignleR.Context
{
    public class AppDbContext:DbContext
    
    {
        public AppDbContext(DbContextOptions<AppDbContext> options):base(options)
        {
            
        }
        public DbSet<MessageModel> Messages { get; set; }
        public DbSet<UserModel> Users { get; set; }
    }
     
}
