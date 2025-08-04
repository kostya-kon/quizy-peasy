<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let socket: any = null;
  let connected = false;
  let message = '';
  let messages: Array<{sender: string, text: string, type: string}> = [];
  let loading = false;

  onMount(() => {
    // Load Socket.IO client
    const script = document.createElement('script');
    script.src = 'https://cdn.socket.io/4.7.4/socket.io.min.js';
    script.onload = () => {
      initSocket();
    };
    document.head.appendChild(script);
  });

  onDestroy(() => {
    if (socket) {
      socket.disconnect();
    }
  });

  function initSocket() {
    // @ts-ignore - Socket.IO is loaded dynamically
    socket = io('http://localhost:3001');
    
    socket.on('connect', () => {
      console.log('Connected to server');
      connected = true;
      addMessage('System', 'Connected to server', 'received');
    });
    
    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      connected = false;
      addMessage('System', 'Disconnected from server', 'received');
    });
    
    socket.on('response', (data: any) => {
      console.log('Received response:', data);
      addMessage('Server', JSON.stringify(data), 'received');
    });
  }

  function sendMessage() {
    if (!message.trim() || !connected) return;
    
    console.log('Sending message:', message);
    socket.emit('message', message);
    addMessage('You', message, 'sent');
    message = '';
  }

  function addMessage(sender: string, text: string, type: string) {
    messages = [...messages, { sender, text, type }];
  }

  function handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      sendMessage();
    }
  }
</script>

<svelte:head>
  <title>WebSocket Test - Quizy Peasy</title>
</svelte:head>

<div class="container">
  <h1>WebSocket Test</h1>
  
  <div class="status" class:connected>
    {connected ? 'Connected' : 'Disconnected'}
  </div>
  
  <div class="input-section">
    <input 
      type="text" 
      bind:value={message} 
      placeholder="Enter your message" 
      on:keypress={handleKeyPress}
      disabled={!connected}
    />
    <button on:click={sendMessage} disabled={!connected || !message.trim()}>
      Send Message
    </button>
  </div>
  
  <div class="messages">
    {#each messages as msg}
      <div class="message {msg.type}">
        <strong>{msg.sender}:</strong> {msg.text}
      </div>
    {/each}
  </div>
</div>

<style>
  .container {
    max-width: 600px;
    margin: 50px auto;
    padding: 20px;
    font-family: Arial, sans-serif;
  }

  h1 {
    text-align: center;
    color: #333;
  }

  .status {
    padding: 10px;
    margin: 10px 0;
    border-radius: 5px;
    text-align: center;
    font-weight: bold;
  }

  .status:not(.connected) {
    background-color: #f8d7da;
    color: #721c24;
  }

  .status.connected {
    background-color: #d4edda;
    color: #155724;
  }

  .input-section {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
  }

  input {
    flex: 1;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
  }

  input:disabled {
    background-color: #f8f9fa;
    cursor: not-allowed;
  }

  button {
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    background-color: #007bff;
    color: white;
    font-size: 14px;
  }

  button:hover:not(:disabled) {
    background-color: #0056b3;
  }

  button:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }

  .messages {
    border: 1px solid #ddd;
    border-radius: 5px;
    height: 300px;
    overflow-y: auto;
    background-color: #f8f9fa;
    padding: 10px;
  }

  .message {
    margin: 5px 0;
    padding: 5px;
    border-radius: 3px;
  }

  .message.sent {
    background-color: #e3f2fd;
  }

  .message.received {
    background-color: #f3e5f5;
  }
</style> 