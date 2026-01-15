document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm_password').value.trim();
    const terms = document.getElementById('terms').checked;
    
    // Validare nume
    if (fullname.length < 3) {
        showAlert('Numele trebuie să conțină cel puțin 3 caractere.', 'error');
        return;
    }
    
    // Validare email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showAlert('Email-ul nu este valid.', 'error');
        return;
    }
    
    // Validare parolă
    if (password.length < 6) {
        showAlert('Parola trebuie să conțină cel puțin 6 caractere.', 'error');
        return;
    }
    
    // Verificare parolă
    if (password !== confirmPassword) {
        showAlert('Parolele nu se potrivesc.', 'error');
        return;
    }
    
    // Verificare termeni
    if (!terms) {
        showAlert('Trebuie să accepți termenii și condițiile.', 'error');
        return;
    }
    
    showAlert('Cont creat cu succes! Redirecționare...', 'success');
    
    setTimeout(() => {
        // this.submit(); // Dezcomenta pentru a trimite formul real
        console.log('Utilizator înregistrat:', {fullname, email});
    }, 1500);
});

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

console.log('Register page loaded successfully');
