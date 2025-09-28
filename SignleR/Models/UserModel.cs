using System.ComponentModel.DataAnnotations;

namespace SignleR.Models
{
    public class UserModel
    {
        [Key]
        public int Id { get; set; }
        public string ConnectionId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public bool IsOnline { get; set; } = true;
        public DateTime ConnectedAt { get; set; } = DateTime.UtcNow;
    }
}
