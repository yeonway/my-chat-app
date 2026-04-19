
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chat</title>
  <script src="/socket.io/socket.io.js"></script>
  <script>
    const socket = io();

    function sendMessage() {
      const message = document.getElementById('message').value;
      socket.emit('chat message', message);
    }

    socket.on('chat message', function(msg) {
      const messages = document.getElementById('messages');
      const messageElement = document.createElement('li');
      messageElement.textContent = msg;
      messages.appendChild(messageElement);
    });
  </script>
</head>
<body>
  <h2>Chat</h2>
  <ul id="messages"></ul>
  <input id="message" type="text" placeholder="Enter message">
  <button onclick="sendMessage()">Send</button>
</body>
</html>
