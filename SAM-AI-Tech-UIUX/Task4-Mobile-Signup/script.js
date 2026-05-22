document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Screen Router States
    const screens = {
        login: document.getElementById('screen-login'),
        signup: document.getElementById('screen-signup'),
        forgot: document.getElementById('screen-forgot'),
        otp: document.getElementById('screen-otp'),
        profile: document.getElementById('screen-profile')
    };

    let activeScreen = screens.login;
    let tempUserSession = {
        username: 'Aura Developer',
        email: 'developer@aura.io'
    };

    function navigateToScreen(targetScreen) {
        if (targetScreen === activeScreen) return;

        // Slide out current active screen
        activeScreen.classList.add('slide-out');
        activeScreen.classList.remove('active');

        const currentActive = activeScreen;

        // Slide in target screen after animation delay
        setTimeout(() => {
            currentActive.classList.remove('slide-out');
            targetScreen.classList.add('active');
            activeScreen = targetScreen;
        }, 300);
    }

    // Navigation buttons binding
    document.getElementById('go-signup').addEventListener('click', () => navigateToScreen(screens.signup));
    document.getElementById('go-login').addEventListener('click', () => navigateToScreen(screens.login));
    document.getElementById('go-forgot').addEventListener('click', () => navigateToScreen(screens.forgot));
    document.getElementById('forgot-back-btn').addEventListener('click', () => navigateToScreen(screens.login));
    document.getElementById('otp-back-btn').addEventListener('click', () => navigateToScreen(screens.signup));

    // Toast Alert Notification
    const toast = document.getElementById('toast');
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Toggle Password Visibility Eye icons
    const pwdToggles = document.querySelectorAll('.pwd-toggle');
    pwdToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = toggle.previousElementSibling;
            const icon = toggle.querySelector('i');

            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fa-solid fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fa-regular fa-eye';
            }
        });
    });

    // Form inputs and validation targets
    const formLogin = document.getElementById('form-login');
    const formSignup = document.getElementById('form-signup');
    const formForgot = document.getElementById('form-forgot');
    const formOtp = document.getElementById('form-otp');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Login Form Submit
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailField = document.getElementById('login-email');
        const pwdField = document.getElementById('login-password');
        
        let isValid = true;

        if (!emailRegex.test(emailField.value)) {
            emailField.closest('.input-field').classList.add('invalid');
            isValid = false;
        } else {
            emailField.closest('.input-field').classList.remove('invalid');
        }

        if (pwdField.value.length < 6) {
            pwdField.closest('.input-field').classList.add('invalid');
            isValid = false;
        } else {
            pwdField.closest('.input-field').classList.remove('invalid');
        }

        if (isValid) {
            tempUserSession.email = emailField.value;
            tempUserSession.username = emailField.value.split('@')[0];
            showToast('Sign In Successful!');
            loadProfilePage();
            navigateToScreen(screens.profile);
        }
    });

    // Sign Up Form Submit
    formSignup.addEventListener('submit', (e) => {
        e.preventDefault();
        const usernameField = document.getElementById('signup-username');
        const emailField = document.getElementById('signup-email');
        const pwdField = document.getElementById('signup-password');
        const confirmField = document.getElementById('signup-confirm-password');

        let isValid = true;

        if (usernameField.value.trim().length < 3) {
            usernameField.closest('.input-field').classList.add('invalid');
            isValid = false;
        } else {
            usernameField.closest('.input-field').classList.remove('invalid');
        }

        if (!emailRegex.test(emailField.value)) {
            emailField.closest('.input-field').classList.add('invalid');
            isValid = false;
        } else {
            emailField.closest('.input-field').classList.remove('invalid');
        }

        if (pwdField.value.length < 6) {
            pwdField.closest('.input-field').classList.add('invalid');
            isValid = false;
        } else {
            pwdField.closest('.input-field').classList.remove('invalid');
        }

        if (pwdField.value !== confirmField.value || confirmField.value === '') {
            confirmField.closest('.input-field').classList.add('invalid');
            isValid = false;
        } else {
            confirmField.closest('.input-field').classList.remove('invalid');
        }

        if (isValid) {
            tempUserSession.username = usernameField.value.trim();
            tempUserSession.email = emailField.value.trim();
            showToast('Verification Code Sent!');
            startOtpTimer();
            navigateToScreen(screens.otp);
        }
    });

    // Forgot Password Form Submit
    formForgot.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailField = document.getElementById('forgot-email');

        if (!emailRegex.test(emailField.value)) {
            emailField.closest('.input-field').classList.add('invalid');
        } else {
            emailField.closest('.input-field').classList.remove('invalid');
            tempUserSession.email = emailField.value;
            tempUserSession.username = emailField.value.split('@')[0];
            showToast('Reset OTP Sent!');
            startOtpTimer();
            navigateToScreen(screens.otp);
        }
    });

    // Password Strength Meter check logic
    const signupPassword = document.getElementById('signup-password');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');

    signupPassword.addEventListener('input', () => {
        const val = signupPassword.value;
        let score = 0;

        if (val.length === 0) {
            strengthBar.style.width = '0%';
            strengthBar.style.background = 'transparent';
            strengthText.textContent = 'Password Strength';
            return;
        }

        if (val.length >= 6) score += 1;
        if (/[A-Z]/.test(val)) score += 1;
        if (/[0-9]/.test(val)) score += 1;
        if (/[^A-Za-z0-9]/.test(val)) score += 1;

        if (score <= 1) {
            strengthBar.style.width = '33%';
            strengthBar.style.background = '#ef4444'; // Red
            strengthText.textContent = 'Strength: Weak';
            strengthText.style.color = '#ef4444';
        } else if (score === 2 || score === 3) {
            strengthBar.style.width = '66%';
            strengthBar.style.background = '#f59e0b'; // Yellow
            strengthText.textContent = 'Strength: Medium';
            strengthText.style.color = '#f59e0b';
        } else {
            strengthBar.style.width = '100%';
            strengthBar.style.background = '#10b981'; // Green
            strengthText.textContent = 'Strength: Strong';
            strengthText.style.color = '#10b981';
        }
    });

    // OTP auto-focus forward/back logic
    const otpBoxes = document.querySelectorAll('.otp-box');
    otpBoxes.forEach((box, index) => {
        box.addEventListener('input', (e) => {
            const val = box.value;
            if (val.length === 1 && index < otpBoxes.length - 1) {
                // Focus next
                otpBoxes[index + 1].focus();
            }
        });

        box.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && box.value.length === 0 && index > 0) {
                // Focus previous
                otpBoxes[index - 1].focus();
            }
        });
    });

    // OTP Resend Countdown Timer
    let otpInterval = null;
    const resendOtpBtn = document.getElementById('resend-otp-btn');
    const otpError = document.getElementById('otp-error');

    function startOtpTimer() {
        clearInterval(otpInterval);
        let count = 30;
        const initialTimerCount = document.getElementById('timer-count');
        if (initialTimerCount) {
            initialTimerCount.textContent = count;
        }
        resendOtpBtn.disabled = true;
        resendOtpBtn.style.color = 'var(--text-muted)';
        
        otpInterval = setInterval(() => {
            count--;
            const currentTimerCount = document.getElementById('timer-count');
            if (currentTimerCount) {
                currentTimerCount.textContent = count;
            }

            if (count <= 0) {
                clearInterval(otpInterval);
                resendOtpBtn.disabled = false;
                resendOtpBtn.style.color = '#6366f1';
                const timerContainer = document.querySelector('.otp-timer');
                if (timerContainer) {
                    timerContainer.innerHTML = 'Code expired. Resend code.';
                }
            }
        }, 1000);
    }

    resendOtpBtn.addEventListener('click', () => {
        // Re-inject countdown layout
        const timerContainer = document.querySelector('.otp-timer');
        if (timerContainer) {
            timerContainer.innerHTML = 'Resend code in <span id="timer-count">30</span>s';
        }
        
        showToast('New verification code sent!');
        startOtpTimer();
    });

    // OTP Submit Verification (Hardcoded code is "1234")
    formOtp.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let code = '';
        otpBoxes.forEach(box => code += box.value);

        if (code === '1234') {
            otpError.style.display = 'none';
            showToast('Account Verified!');
            loadProfilePage();
            navigateToScreen(screens.profile);
        } else {
            otpError.style.display = 'block';
            otpBoxes.forEach(box => box.value = '');
            otpBoxes[0].focus();
        }
    });

    // Profile Page Data Bindings
    const profileNameDisplay = document.getElementById('profile-name-display');
    const profileEmailDisplay = document.getElementById('profile-email-display');

    function loadProfilePage() {
        profileNameDisplay.textContent = tempUserSession.username;
        profileEmailDisplay.textContent = tempUserSession.email;
    }

    // Profile Page Log Out action
    document.getElementById('logout-btn').addEventListener('click', () => {
        showToast('Signed Out Successfully.');
        
        // Reset forms
        formLogin.reset();
        formSignup.reset();
        formForgot.reset();
        formOtp.reset();
        
        // Reset password strength UI
        strengthBar.style.width = '0%';
        strengthBar.style.background = 'transparent';
        strengthText.textContent = 'Password Strength';
        
        navigateToScreen(screens.login);
    });
});
