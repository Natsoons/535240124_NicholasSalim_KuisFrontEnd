document.addEventListener('DOMContentLoaded', function() {

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirm-password');
        const messageDiv = document.getElementById('message');

        signupForm.addEventListener('submit', function(event) {

            event.preventDefault(); 

            const passwordValue = passwordInput.value;
            const confirmPasswordValue = confirmPasswordInput.value;

            if (passwordValue !== confirmPasswordValue) {
                messageDiv.textContent = 'Konfirmasi kata sandi tidak cocok!';
                messageDiv.className = 'message error';
            } else {
                messageDiv.textContent = 'Registrasi berhasil! Semua data valid.';
                messageDiv.className = 'message success';

                setTimeout(function() {
                    window.location.href = '535240124_NicholasSalim_Kuis.html';
                }, 2000);
            }
        });
    }
});