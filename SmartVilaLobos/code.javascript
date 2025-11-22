// Elementos
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const dashboardBtn = document.getElementById('dashboardBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const closeLogin = document.getElementById('closeLogin');
const closeRegister = document.getElementById('closeRegister');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const dashboard = document.getElementById('dashboard');

// API
const API_BASE = 'https://smart-cities-hub.preview.emergentagent.com/api/auth';

// Verificar Login
if (localStorage.getItem('token')) {
    dashboardBtn.style.display = 'inline-block';
    loginBtn.style.display = 'none';
    registerBtn.style.display = 'none';
}

// Modais
loginBtn.addEventListener('click', () => loginModal.style.display = 'block');
registerBtn.addEventListener('click', () => registerModal.style.display = 'block');
closeLogin.addEventListener('click', () => loginModal.style.display = 'none');
closeRegister.addEventListener('click', () => registerModal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === registerModal) registerModal.style.display = 'none';
});

// Registro
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    try {
        const response = await fetch(`${API_BASE}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('token', data.access_token);
            alert('Registro OK!');
            registerModal.style.display = 'none';
        } else {
            alert('Erro: ' + data.detail);
        }
    } catch (error) {
        alert('Erro: ' + error.message);
    }
});

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('token', data.access_token);
            dashboardBtn.style.display = 'inline-block';
            loginBtn.style.display = 'none';
            registerBtn.style.display = 'none';
            alert('Login OK!');
            loginModal.style.display = 'none';
        } else {
            alert('Erro: ' + data.detail);
        }
    } catch (error) {
        alert('Erro: ' + error.message);
    }
});

// Dashboard
dashboardBtn.addEventListener('click', () => {
    const token = localStorage.getItem('token');
    if (token) {
        dashboard.style.display = 'block';
        initDashboard();
    } else {
        alert('Login primeiro.');
    }
});

function initDashboard() {
    // Mapa
    const map = L.map('map').setView([-23.545, -46.733], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    L.marker([-23.545, -46.733]).addTo(map).bindPopup('Parque Vila Lobos');

    // Gráfico
    const ctx = document.getElementById('iotChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['80s', '90s', '2000s', 'Hoje'],
            datasets: [{ label: 'IoT Data', data: [20, 22, 24, 25], borderColor: '#667eea' }]
        }
    });
}

// Scroll to Top
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) scrollTopBtn.classList.add('show');
    else scrollTopBtn.classList.remove('show');
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Animações
window.addEventListener('load', () => {
    document.querySelectorAll('.card').forEach((card, i) => {
        setTimeout(() => card.style.opacity = '1', i * 100);
    });
});
