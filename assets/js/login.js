document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('toggle-password');
    
    // Popup elements
    const popupOverlay = document.getElementById('popup');
    const popupIcon = document.getElementById('popup-icon');
    const popupTitle = document.getElementById('popup-title');
    const popupMessage = document.getElementById('popup-message');
    const popupCloseBtn = document.getElementById('popup-close-btn');
    
    // Check if already logged in
    if(sessionStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'index.html';
    }

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            togglePasswordBtn.classList.remove('fa-eye');
            togglePasswordBtn.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            togglePasswordBtn.classList.remove('fa-eye-slash');
            togglePasswordBtn.classList.add('fa-eye');
        }
    });

    const showPopup = (type, title, message, callback = null) => {
        // Set icon
        popupIcon.innerHTML = type === 'success' ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-circle"></i>';
        popupIcon.className = 'popup-icon ' + type;
        
        // Set text
        popupTitle.textContent = title;
        popupMessage.textContent = message;
        
        // Change button color based on type
        popupCloseBtn.style.backgroundColor = type === 'success' ? 'var(--success-color)' : 'var(--danger-color)';
        
        // Show
        popupOverlay.classList.add('active');

        // Handle Close
        popupCloseBtn.onclick = () => {
            popupOverlay.classList.remove('active');
            if (callback) callback();
        };
    };

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = usernameInput.value;
        const password = passwordInput.value;
        
        // Mock authentication
        if (username === 'admin' && password === 'admin123') {
            sessionStorage.setItem('isLoggedIn', 'true');
            showPopup('success', 'Login Berhasil!', 'Selamat datang kembali, Kasir.', () => {
                window.location.href = 'index.html';
            });
        } else {
            showPopup('error', 'Login Gagal!', 'Username atau password salah. Silakan coba lagi.');
        }
    });
});
