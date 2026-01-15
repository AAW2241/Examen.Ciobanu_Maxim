// Validare form Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Validare email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showAlert('Vă rugăm introduceți un email valid.', 'error');
        return;
    }
    
    // Validare parolă
    if (password.length < 6) {
        showAlert('Parola trebuie să conțină cel puțin 6 caractere.', 'error');
        return;
    }
    
    // Simulare conectare (în producție, aceasta ar trimite o cerere la server)
    showAlert('Autentificare în curs...', 'success');
    
    // Trimite formul
    setTimeout(() => {
        // this.submit(); // Dezcomenta pentru a trimite formul real
        console.log('Form validat cu succes!');
        console.log('Email:', email);
        console.log('Password length:', password.length);
    }, 1500);
});

// Funcție pentru afișare alerte
function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    if (type === 'error') {
        alert.style.backgroundColor = '#ff6b6b';
        alert.style.color = 'white';
    } else if (type === 'success') {
        alert.style.backgroundColor = '#51cf66';
        alert.style.color = 'white';
    }
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 4000);
}

// Forgot password link
document.querySelector('.forgot-password').addEventListener('click', function(e) {
    e.preventDefault();
    const email = prompt('Introduceți email-ul pentru resetare parola:');
    if (email) {
        showAlert(`Linkul de resetare a fost trimis la ${email}`, 'success');
    }
});

console.log('Login page loaded successfully');
