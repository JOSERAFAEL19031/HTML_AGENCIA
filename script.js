const form = document.getElementById('playerForm');
const playersDiv = document.getElementById('players');
let players = JSON.parse(localStorage.getItem('k7_players')) || [];

// Registrar jugador
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const player = {
    id: document.getElementById('idJugador').value.trim(),
    name: document.getElementById('name').value.trim(),
    club: document.getElementById('club').value.trim(),
    status: document.getElementById('status').value,
    age: document.getElementById('age').value.trim()
  };

  if (!player.id || !player.name) {
    alert('Por favor, complete todos los campos obligatorios.');
    return;
  }

  // Evitar IDs repetidos
  if (players.some(p => p.id === player.id)) {
    alert('Ya existe un jugador con ese ID.');
    return;
  }

  players.push(player);
  localStorage.setItem('k7_players', JSON.stringify(players));
  renderPlayers();
  form.reset();
});

// Mostrar jugadores
function renderPlayers() {
  playersDiv.innerHTML = '';
  if (players.length === 0) {
    playersDiv.innerHTML = '<p style="color:gray">No hay jugadores registrados.</p>';
    return;
  }

  players.forEach(player => {
    const card = document.createElement('div');
    card.className = 'player-card';
    card.innerHTML = `
      <div class="player-info">
        <h3>${player.name}</h3>
        <p><strong>ID:</strong> ${player.id}</p>
        <p><strong>Equipo:</strong> ${player.club}</p>
        <p><strong>Estatus:</strong> ${player.status}</p>
        <p><strong>Edad:</strong> ${player.age} años</p>
      </div>
      <div class="actions">
        <button onclick="editPlayer('${player.id}')">✏️ Editar</button>
        <button onclick="deletePlayer('${player.id}')">🗑️ Eliminar</button>
      </div>
    `;
    playersDiv.appendChild(card);
  });
}

// Eliminar jugador
function deletePlayer(id) {
  if (confirm('¿Eliminar este jugador?')) {
    players = players.filter(p => p.id !== id);
    localStorage.setItem('k7_players', JSON.stringify(players));
    renderPlayers();
  }
}

// Editar jugador
function editPlayer(id) {
  const player = players.find(p => p.id === id);
  if (!player) return;

  document.getElementById('idJugador').value = player.id;
  document.getElementById('name').value = player.name;
  document.getElementById('club').value = player.club;
  document.getElementById('status').value = player.status;
  document.getElementById('age').value = player.age;

  deletePlayer(id);
}

renderPlayers();
