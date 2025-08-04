<script lang="ts">
  import { onMount } from 'svelte';

  let result = '';
  let gameId = '';
  let gameStatus = '';
  let loading = false;

  const API_BASE = 'http://localhost:3000/games';

  async function createGame() {
    loading = true;
    result = 'Creating game...';
    
    try {
      const response = await fetch(`${API_BASE}/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        result = `Game created successfully!\n\nGame ID: ${data.game.id}\nStatus: ${data.game.status}\nCreated: ${new Date(data.game.createdAt).toLocaleString()}`;
      } else {
        result = `Error: ${data.error}`;
      }
    } catch (error) {
      result = `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      loading = false;
    }
  }

  async function getGame() {
    if (!gameId.trim()) {
      alert('Please enter a game ID');
      return;
    }

    loading = true;
    result = 'Fetching game...';
    
    try {
      const response = await fetch(`${API_BASE}/game/${gameId}`);
      const data = await response.json();
      
      if (data.success) {
        result = `Game found!\n\nGame ID: ${data.game.id}\nStatus: ${data.game.status}\nCreated: ${new Date(data.game.createdAt).toLocaleString()}`;
      } else {
        result = `Error: ${data.error}`;
      }
    } catch (error) {
      result = `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      loading = false;
    }
  }

  async function updateGameStatus() {
    if (!gameId.trim() || !gameStatus.trim()) {
      alert('Please enter both game ID and status');
      return;
    }

    loading = true;
    result = 'Updating game status...';
    
    try {
      const response = await fetch(`${API_BASE}/game/${gameId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: gameStatus })
      });
      
      const data = await response.json();
      
      if (data.success) {
        result = `Game status updated!\n\nGame ID: ${data.game.id}\nNew Status: ${data.game.status}\nUpdated: ${new Date(data.game.updatedAt).toLocaleString()}`;
      } else {
        result = `Error: ${data.error}`;
      }
    } catch (error) {
      result = `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Games Test - Quizy Peasy</title>
</svelte:head>

<div class="container">
  <h1>Games Test</h1>
  
  <div class="buttons">
    <button on:click={createGame} disabled={loading}>
      {loading ? 'Creating...' : 'Create Game'}
    </button>
    <button on:click={getGame} disabled={loading}>
      {loading ? 'Fetching...' : 'Get Game'}
    </button>
    <button on:click={updateGameStatus} disabled={loading}>
      {loading ? 'Updating...' : 'Update Game Status'}
    </button>
  </div>
  
  <div class="inputs">
    <input 
      type="text" 
      bind:value={gameId} 
      placeholder="Enter game ID" 
      disabled={loading}
    />
    <input 
      type="text" 
      bind:value={gameStatus} 
      placeholder="Enter new status (active/finished)" 
      disabled={loading}
    />
  </div>
  
  <div class="result">
    <pre>{result}</pre>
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

  .buttons {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    flex-wrap: wrap;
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

  .inputs {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;
  }

  input {
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
  }

  input:disabled {
    background-color: #f8f9fa;
    cursor: not-allowed;
  }

  .result {
    margin-top: 20px;
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 5px;
    background-color: #f8f9fa;
    min-height: 100px;
  }

  .result pre {
    margin: 0;
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: 'Courier New', monospace;
    font-size: 14px;
  }
</style> 