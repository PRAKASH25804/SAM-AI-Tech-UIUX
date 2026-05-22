document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateCodeSnippet();
    });

    // Ripple Effect Logic
    function createRipple(e) {
        const button = e.currentTarget;
        
        // Remove existing ripples if fast-clicking
        const oldRipples = button.getElementsByClassName('ripple-effect');
        while(oldRipples.length > 0) {
            oldRipples[0].parentNode.removeChild(oldRipples[0]);
        }

        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        const rect = button.getBoundingClientRect();
        const left = e.clientX - rect.left - radius;
        const top = e.clientY - rect.top - radius;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${left}px`;
        circle.style.top = `${top}px`;
        circle.classList.add('ripple-effect');

        // Check if button is light or dark to style the ripple appropriately
        const theme = htmlElement.getAttribute('data-theme');
        if (theme === 'light') {
            circle.style.background = 'rgba(0, 0, 0, 0.15)';
        } else {
            circle.style.background = 'rgba(255, 255, 255, 0.35)';
        }

        button.appendChild(circle);

        circle.addEventListener('animationend', () => {
            circle.remove();
        });
    }

    // Attach Ripple to static buttons
    const rippleButtons = document.querySelectorAll('.btn-ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', createRipple);
    });

    // Sandbox Playground Logic
    const btnSelector = document.getElementById('btn-selector');
    const btnText = document.getElementById('btn-text');
    const btnRadius = document.getElementById('btn-radius');
    const btnBlur = document.getElementById('btn-blur');
    const btnRippleToggle = document.getElementById('btn-ripple-toggle');
    const btnDisabledToggle = document.getElementById('btn-disabled-toggle');
    const sandboxBtn = document.getElementById('sandbox-btn');
    
    const radiusValue = document.getElementById('radius-value');
    const blurValue = document.getElementById('blur-value');
    const codeOutput = document.getElementById('code-output');
    const copyCodeBtn = document.getElementById('copy-code-btn');

    // Preset mappings
    const presets = {
        'btn-login': 'Login',
        'btn-signup': 'Sign Up',
        'btn-buynow': 'Buy Now',
        'btn-submit': 'Submit',
        'btn-cancel': 'Cancel'
    };

    // Update Sandbox button live style
    function updateSandboxButton() {
        const currentPreset = btnSelector.value;
        
        // Update class list (remove other presets, add current)
        sandboxBtn.className = 'btn';
        sandboxBtn.classList.add(currentPreset);

        // Update Text
        sandboxBtn.textContent = btnText.value;

        // Apply Custom Slider Styles
        sandboxBtn.style.borderRadius = `${btnRadius.value}px`;
        sandboxBtn.style.backdropFilter = `blur(${btnBlur.value}px)`;
        sandboxBtn.style.webkitBackdropFilter = `blur(${btnBlur.value}px)`;

        // Ripple toggle
        if (btnRippleToggle.checked) {
            sandboxBtn.classList.add('btn-ripple');
            sandboxBtn.addEventListener('click', createRipple);
        } else {
            sandboxBtn.classList.remove('btn-ripple');
            sandboxBtn.removeEventListener('click', createRipple);
        }

        // Disabled state toggle
        if (btnDisabledToggle.checked) {
            sandboxBtn.setAttribute('disabled', 'true');
        } else {
            sandboxBtn.removeAttribute('disabled');
        }

        // Update value displays
        radiusValue.textContent = `${btnRadius.value}px`;
        blurValue.textContent = `${btnBlur.value}px`;

        updateCodeSnippet();
    }

    // Code generator snippet
    function updateCodeSnippet() {
        const text = btnText.value;
        const preset = btnSelector.value;
        const radius = btnRadius.value;
        const blur = btnBlur.value;
        const ripple = btnRippleToggle.checked;
        const disabled = btnDisabledToggle.checked;

        const disabledAttr = disabled ? ' disabled' : '';
        const rippleClass = ripple ? ' btn-ripple' : '';

        // Generate CSS overrides text if not default
        let customStyles = '';
        if (radius !== '12' || blur !== '16') {
            customStyles = `\n/* Optional inline or scoped override styles */\n.custom-${preset} {\n  border-radius: ${radius}px;\n  backdrop-filter: blur(${blur}px);\n  -webkit-backdrop-filter: blur(${blur}px);\n}`;
        }

        const htmlCode = `<button class="btn ${preset}${rippleClass}"${disabledAttr}>${text}</button>${customStyles}`;
        codeOutput.textContent = htmlCode;
    }

    // Event listeners for playground
    btnSelector.addEventListener('change', (e) => {
        // Automatically match input text to preset name when switching
        btnText.value = presets[e.target.value];
        updateSandboxButton();
    });

    btnText.addEventListener('input', updateSandboxButton);
    btnRadius.addEventListener('input', updateSandboxButton);
    btnBlur.addEventListener('input', updateSandboxButton);
    btnRippleToggle.addEventListener('change', updateSandboxButton);
    btnDisabledToggle.addEventListener('change', updateSandboxButton);

    // Initial setup
    updateSandboxButton();

    // Copy Code to Clipboard
    copyCodeBtn.addEventListener('click', () => {
        const textToCopy = codeOutput.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            const icon = copyCodeBtn.querySelector('i');
            icon.className = 'fa-solid fa-check';
            copyCodeBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
            
            setTimeout(() => {
                copyCodeBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });
});
