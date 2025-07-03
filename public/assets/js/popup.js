const overlay = document.getElementById('dialog-overlay');
const dialog = document.getElementById('dialog');
const registerTab = document.getElementById('register-tab');
const loginTab = document.getElementById('login-tab');
const registerPanel = document.getElementById('register-panel');
const loginPanel = document.getElementById('login-panel');
const closeBtn = document.getElementById('close-btn');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');
const tryFreeButtons = document.querySelectorAll('.google-btn'); // Select all buttons with google-btn class

function openDialog(tab = 'register') {
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    dialog.setAttribute('aria-hidden', 'false');

    if (tab === 'register') {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerPanel.classList.remove('hidden');
        loginPanel.classList.add('hidden');
    } else {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginPanel.classList.remove('hidden');
        registerPanel.classList.add('hidden');
    }
}

function closeDialog() {
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');
    dialog.setAttribute('aria-hidden', 'true');
}

// Event listeners for register and login buttons
registerBtn.addEventListener('click', () => openDialog('register'));
loginBtn.addEventListener('click', () => openDialog('login'));
closeBtn.addEventListener('click', closeDialog);
registerTab.addEventListener('click', () => openDialog('register'));
loginTab.addEventListener('click', () => openDialog('login'));

// Event listener for all "Try For FREE" or "See How It Works" buttons
tryFreeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default link navigation
        openDialog('register'); // Open the register popup
    });
});