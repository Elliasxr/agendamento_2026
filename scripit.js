// Estado do App
let currentPlate = "";
let selectedDay = null;
const db = {};

// Função para voltar para a lista de placas
function showPlates() {
    document.getElementById('view-plates').classList.remove('hidden');
    document.getElementById('view-calendar').classList.add('hidden');
    document.getElementById('view-form').classList.add('hidden');
}

// Quando clicar em uma placa
function selectPlate(plate) {
    currentPlate = plate;
    document.getElementById('calendar-title').innerText = `Veículo: ${plate}`;
    showCalendar();
}

// Mostra o calendário
function showCalendar() {
    document.getElementById('view-plates').classList.add('hidden');
    document.getElementById('view-calendar').classList.remove('hidden');
    document.getElementById('view-form').classList.add('hidden');
    renderCalendar();
}

// Gera os dias do calendário
function renderCalendar() {
    const grid = document.getElementById('calendar-days');
    grid.innerHTML = "";
    
    // Simulação de 30 dias (Abril)
    for (let i = 1; i <= 30; i++) {
        const dayDiv = document.createElement('div');
        const isBooked = db[currentPlate] && db[currentPlate][i];
        
        dayDiv.className = `day ${isBooked ? 'booked' : 'available'}`;
        dayDiv.innerText = i;
        dayDiv.onclick = () => handleDayClick(i, isBooked);
        grid.appendChild(dayDiv);
    }
}

// Quando clicar em um dia específico
function handleDayClick(day, isBooked) {
    selectedDay = day;
    if (isBooked) {
        alert(`Este veículo já está reservado por ${db[currentPlate][day].nome}`);
    } else {
        document.getElementById('view-calendar').classList.add('hidden');
        document.getElementById('view-form').classList.remove('hidden');
    }
}

// Finaliza o agendamento
function confirmSchedule() {
    const nome = document.getElementById('nome').value;
    const matricula = document.getElementById('matricula').value;
    
    if(!nome || !matricula) {
        return alert("Por favor, preencha os dados obrigatórios.");
    }

    if (!db[currentPlate]) {
        db[currentPlate] = {};
    }

    // Salva os dados na memória
    db[currentPlate][selectedDay] = { 
        nome: nome,
        matricula: matricula,
        destino: document.getElementById('destino').value,
        empresa: document.getElementById('empresa').value,
        servico: document.getElementById('servico').value
    };

    alert("Agendamento SESI realizado com sucesso!");
    document.getElementById('schedule-form').reset();
    showCalendar();
}