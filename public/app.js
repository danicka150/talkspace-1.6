const socket = io();
let currentUser = '';

function joinChat() {
    const username = document.getElementById('usernameInput').value.trim();
    if (username.length < 2) {
        alert('Имя должно быть не менее 2 символов');
        return;
    }
    
    currentUser = username;
    socket.emit('user-join', username);
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('chatContainer').style.display = 'flex';
    document.getElementById('messageInput').focus();
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (text) {
        socket.emit('send-message', { text });
        input.value = '';
    }
}

// Enter для отправки
document.getElementById('messageInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Socket события
socket.on('message-history', (messages) => {
    const container = document.getElementById('messages');
    messages.forEach(msg => addMessage(msg));
});

socket.on('new-message', (message) => {
    addMessage(message);
});

socket.on('user-joined', (username) => {
    addSystemMessage(${username} присоединился к чату);
});

socket.on('user-left', (username) => {
    addSystemMessage(${username} покинул чат);
});

socket.on('online-users', (users) => {
    document.getElementById('onlineCount').textContent = Online: ${users.length};
});

function addMessage(message) {
    const container = document.getElementById('messages');
    const messageDiv = document.createElement('div');
    
    if (message.username === 'system') {
        messageDiv.className = 'message system';
        messageDiv.innerHTML = message.text;
    } else {
        const isOwn = message.username === currentUser;
        messageDiv.className = message ${isOwn ? 'own' : 'other'};
        messageDiv.innerHTML = 
            <div class="message-info">${message.username} • ${message.time}</div>
            ${message.text}
        ;
    }
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

function addSystemMessage(text) {
    addMessage({
        username: 'system',
        text: text,
        time: new Date().toLocaleTimeString()
    });
}