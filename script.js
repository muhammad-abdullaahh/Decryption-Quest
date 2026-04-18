document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginContainer = document.getElementById('login-container');
    const successScreen = document.getElementById('success-screen');
    const errorMsg = document.getElementById('error-msg');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Correct credentials as specified by user
            const correctCreds = "Muhammad Abdullah";

            if (username === correctCreds && password === correctCreds) {
                // Success
                loginContainer.style.display = 'none';
                successScreen.style.display = 'block';
                
                // Add some sparkle or effect?
                console.log("Access Granted");
            } else {
                // Failure
                errorMsg.style.display = 'block';
                
                // Shake effect
                loginContainer.animate([
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-10px)' },
                    { transform: 'translateX(10px)' },
                    { transform: 'translateX(0)' }
                ], {
                    duration: 300,
                    iterations: 1
                });
            }
        });
    }
});
