const AUTH_KEY = 'DIVINA2020';
let isAuthenticated = false;

document.addEventListener('DOMContentLoaded', () => {
    showAuthScreen();
    setupAuthForm();
});

function showAuthScreen() {
    const authScreen = document.getElementById('authScreen');
    const mainContainer = document.getElementById('mainContainer');
    if (!authScreen || !mainContainer) return;
    
    authScreen.style.display = 'flex';
    mainContainer.style.display = 'none';
    isAuthenticated = false;
    
    const errorDiv = document.getElementById('authError');
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
    
    const keyInput = document.getElementById('authKey');
    if (keyInput) {
        keyInput.value = '';
        keyInput.focus();
    }
}

function authenticateUser() {
    const authScreen = document.getElementById('authScreen');
    const mainContainer = document.getElementById('mainContainer');
    if (!authScreen || !mainContainer) return;
    
    authScreen.style.display = 'none';
    mainContainer.style.display = 'grid';
    isAuthenticated = true;
}

function validateKey(key) {
    return key && key.trim() === AUTH_KEY;
}

function setupAuthForm() {
    const authForm = document.getElementById('authForm');
    if (!authForm) return;
    
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const keyInput = document.getElementById('authKey');
        if (!keyInput) return;
        
        const enteredKey = keyInput.value.trim();
        if (validateKey(enteredKey)) {
            authenticateUser();
            const errorDiv = document.getElementById('authError');
            if (errorDiv) errorDiv.style.display = 'none';
        } else {
            const errorDiv = document.getElementById('authError');
            if (errorDiv) {
                errorDiv.textContent = 'Llave incorrecta. Por favor, intenta nuevamente.';
                errorDiv.style.display = 'block';
                errorDiv.className = 'auth-error auth-error-show';
            }
            keyInput.value = '';
            keyInput.focus();
        }
    });
}

window.auth = {
    isAuthenticated: () => isAuthenticated,
    validateKey: validateKey
};
