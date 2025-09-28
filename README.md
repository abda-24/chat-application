<p align="center">
  <img src="https://i.imgur.com/your-chat-app-banner.png" alt="SignalR Chat App Project Banner"/>
</p>

<h1 align="center">
  🚀 Real-Time Chat Application 🚀
</h1>

<p align="center">
  <strong>A full-featured chat application built with ASP.NET Core and SignalR.</strong>
</p>

<p align="center">
    This project demonstrates the power of real-time web communication using WebSockets via SignalR. It's a complete solution featuring one-to-one messaging, group chats, and persistent message history, all wrapped in a clean and responsive UI.
</p>

<p align="center">
  <a href="https://github.com/your-username/your-repo/stargazers"><img src="https://img.shields.io/github/stars/your-username/your-repo?style=for-the-badge&logo=github&color=FFC107" alt="Stars Badge"/></a>
  <a href="https://github.com/your-username/your-repo/network/members"><img src="https://img.shields.io/github/forks/your-username/your-repo?style=for-the-badge&logo=github&color=8BC34A" alt="Forks Badge"/></a>
  <a href="https://github.com/your-username/your-repo/issues"><img src="https://img.shields.io/github/issues/your-username/your-repo?style=for-the-badge&logo=github&color=F44336" alt="Issues Badge"/></a>
</p>

<p align="center">
  <img src="https://i.imgur.com/your-chat-demo.gif" alt="API Demo GIF" width="80%">
  <br/>
  <em><small>ACTION: Record a short GIF of the chat app in action and replace the link above.</small></em>
</p>

---

## ✨ Key Features

* **💬 Instant Messaging:** Real-time, bi-directional communication between clients.
* **👥 Group Chat:** Support for creating, joining, and leaving dynamic chat rooms.
* **💾 Message Persistence:** Chat history is saved to a database via Entity Framework Core.
* **📱 Responsive Design:** A clean and modern UI that works seamlessly on both desktop and mobile devices.
* **🔌 WebSocket Foundation:** Built on top of SignalR, which intelligently falls back to other transport methods when WebSockets aren't available.

---

## 🛠️ How It Works: The Architecture

The application uses a simple but powerful client-server architecture with the **SignalR Hub** acting as the central message broker.

```mermaid
sequenceDiagram
    participant ClientA as 👩‍💻 Client A
    participant Hub as 📡 SignalR Hub (Server)
    participant DB as 🗄️ Database
    participant ClientB as 👨‍💻 Client B

    ClientA->>Hub: Connects
    Hub-->>ClientA: Connection Established

    ClientB->>Hub: Connects
    Hub-->>ClientB: Connection Established

    ClientA->>Hub: SendMessage("Hello!", "ClientB")
    Hub->>DB: SaveMessage("Hello!", "ClientA", "ClientB")
    DB-->>Hub: Message Saved
    Hub->>ClientB: ReceiveMessage("Hello!", "ClientA")
```

1.  **Connection:** Clients establish a persistent connection to the SignalR Hub.
2.  **Sending Messages:** When a client sends a message, it calls a method on the Hub.
3.  **Processing & Persistence:** The Hub receives the message, processes it, and saves it to the database using Entity Framework Core.
4.  **Broadcasting:** The Hub then pushes the message out to the intended recipient(s) (either a specific user or all users in a group) in real-time.

---

## 🎨 Tech Stack & Tools

| Category    | Technology                                                                                                                                                                                                                                                                              |
|-------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Backend** | <img src="https://img.shields.io/badge/.NET-8-512BD4?style=for-the-badge&logo=dotnet" alt=".NET 8"/> <img src="https://img.shields.io/badge/ASP.NET Core-8-512BD4?style=for-the-badge&logo=dotnet" alt="ASP.NET Core"/> <img src="https://img.shields.io/badge/SignalR-0078D4?style=for-the-badge" alt="SignalR"/> |
| **Data** | <img src="https://img.shields.io/badge/Entity Framework-Core-512BD4?style=for-the-badge&logo=dotnet" alt="EF Core"/> <img src="https://img.shields.io/badge/SQL Server-CC2927?style=for-the-badge&logo=microsoft-sql-server" alt="SQL Server"/>                                     |
| **Frontend**| <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/> <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/> <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/> |

---

## 🚀 Getting Started

<details>
<summary><strong>Click to Expand Setup Guide</strong></summary>
<br/>

To get a local copy up and running, follow these simple steps.

### Prerequisites
* [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
* A SQL Server instance (or any other DB compatible with EF Core).

### ⚙️ Backend Setup

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/your-username/your-repo.git](https://github.com/your-username/your-repo.git)
    cd your-repo
    ```
2.  **Configure Connection String:**
    Open `appsettings.json` and update the `DefaultConnection` string to point to your database.
    ```json
    "ConnectionStrings": {
      "DefaultConnection": "Server=.;Database=SignalRChatDb;Trusted_Connection=True;TrustServerCertificate=True;"
    }
    ```
3.  **Apply Database Migrations:**
    ```bash
    dotnet ef database update
    ```
4.  **Run the Backend Server:**
    ```bash
    dotnet run
    ```
    The server will start, typically on `https://localhost:7001`.

### 🌐 Frontend Setup
The front end is built with vanilla HTML, CSS, and JavaScript. No build step is required!

1.  Navigate to the `wwwroot` folder in the project.
2.  Open the `index.html` file in your favorite web browser.
3.  Start chatting!

</details>
