document.addEventListener("DOMContentLoaded", function () {

   
    const userName = prompt("Please enter your name:");
    if (!userName) {
        alert("You must enter a name to join the chat.");
        return;
    }

   
    const messageInput = document.getElementById("messageInp");
    const messageToGroupInput = document.getElementById("messageToGroupInp");
    const groupNameInput = document.getElementById("groupNameInp");
    const conversationList = document.getElementById("conversation");
    const groupConversationList = document.getElementById("groupConversationUL");

    const sendMessageBtn = document.getElementById("sendMessageBtn");
    const joinGroupBtn = document.getElementById("joinGroupBtn");
    const sendMessageToGroupBtn = document.getElementById("sendMessageToGroupBtn");

    const proxyConnection = new signalR.HubConnectionBuilder()
        .withUrl("/chat") 
        .build();

    proxyConnection.start()
        .then(() => console.log("✅ Connected to ChatHub"))
        .catch(error => console.error("❌ SignalR Connection Error:", error));

    
    sendMessageBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const message = messageInput.value.trim();
        if (!message) return;

        proxyConnection.invoke("SendMessage", userName, message)
            .then(() => messageInput.value = "")
            .catch(err => console.error(err.toString()));
    });

    proxyConnection.on("ReceiveMessage", function (user, message) {
        const listItem = document.createElement("li");
        listItem.innerHTML = `<strong>${user}:</strong> ${message}`;
        conversationList.appendChild(listItem);
    });

   
    joinGroupBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const groupName = groupNameInput.value.trim();
        if (!groupName) {
            alert("Enter a group name first!");
            return;
        }

        proxyConnection.invoke("JoinGroup", groupName, userName)
            .then(() => {
                alert(`✅ Joined group: ${groupName}`);
                messageToGroupInput.disabled = false;
                sendMessageToGroupBtn.disabled = false;
            })
            .catch(err => console.error(err.toString()));
    });

  
    proxyConnection.on("NewMemberJoin", function (user, groupName) {
        const listItem = document.createElement("li");
        listItem.innerHTML = `<em>👋 ${user} joined group <strong>${groupName}</strong></em>`;
        groupConversationList.appendChild(listItem);
    });

   
    sendMessageToGroupBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const groupName = groupNameInput.value.trim();
        const message = messageToGroupInput.value.trim();

        if (!groupName || !message) return;

        proxyConnection.invoke("SendMessageToGroup", groupName, userName, message)
            .then(() => messageToGroupInput.value = "")
            .catch(err => console.error(err.toString()));
    });

  
    proxyConnection.on("ReceiveMessageFromGroup", function (sender, message) {
        const listItem = document.createElement("li");
        listItem.innerHTML = `<strong>${sender}:</strong> ${message}`;
        groupConversationList.appendChild(listItem);
    });

});
