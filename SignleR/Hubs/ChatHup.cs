using Microsoft.AspNetCore.SignalR;
using SignleR.Context;
using SignleR.Models;

public class ChatHub : Hub
{
    private readonly ILogger<ChatHub> _logger;
    private readonly AppDbContext _dbContext;

    public ChatHub(ILogger<ChatHub> logger, AppDbContext dbContext)
    {
        _logger = logger;
        _dbContext = dbContext;
    }

    public async Task SendMessage(string user, string message)
    {
        var msg = new MessageModel
        {
            User = user,
            Text = message,
            SentAt = DateTime.UtcNow
        };

        _dbContext.Messages.Add(msg);
        await _dbContext.SaveChangesAsync();

        await Clients.All.SendAsync("ReceiveMessage", user, message);
    }

    public async Task JoinGroup(string groupName, string user)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);

        await Clients.OthersInGroup(groupName)
            .SendAsync("NewMemberJoin", user, groupName);

        _logger.LogInformation($"{user} joined {groupName} (ConnectionId: {Context.ConnectionId})");
    }

    public async Task SendMessageToGroup(string groupName, string sender, string message)
    {
        var msg = new MessageModel
        {
            User = sender,
            Text = message,
            SentAt = DateTime.UtcNow
        };

        _dbContext.Messages.Add(msg);
        await _dbContext.SaveChangesAsync();

        await Clients.Group(groupName)
            .SendAsync("ReceiveMessageFromGroup", sender, message);
    }
}
