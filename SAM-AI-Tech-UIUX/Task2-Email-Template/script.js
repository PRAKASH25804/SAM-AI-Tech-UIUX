document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle (Light/Dark Showcase Page)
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

    // Content Live-Bindings
    const inputLogo = document.getElementById('input-logo');
    const inputWelcome = document.getElementById('input-welcome');
    const inputBody = document.getElementById('input-body');
    const inputCtaText = document.getElementById('input-cta-text');

    const previewLogo = document.getElementById('preview-logo');
    const previewWelcome = document.getElementById('preview-welcome');
    const previewBody = document.getElementById('preview-body');
    const previewCta = document.getElementById('preview-cta');

    function updateBindings() {
        previewLogo.textContent = inputLogo.value.toUpperCase();
        previewWelcome.textContent = inputWelcome.value;
        previewBody.textContent = inputBody.value;
        previewCta.textContent = inputCtaText.value;
    }

    inputLogo.addEventListener('input', updateBindings);
    inputWelcome.addEventListener('input', updateBindings);
    inputBody.addEventListener('input', updateBindings);
    inputCtaText.addEventListener('input', updateBindings);

    // Color Accent Presets
    const colorDots = document.querySelectorAll('.color-dot');
    const templateRoot = document.getElementById('email-template-root');

    // Default accent
    let currentAccent = 'violet';
    document.body.classList.add('theme-violet');

    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            // Deactivate previous active dots
            colorDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            // Remove old accent theme class from body
            document.body.classList.remove(`theme-${currentAccent}`);
            
            // Set new accent
            currentAccent = dot.getAttribute('data-color');
            document.body.classList.add(`theme-${currentAccent}`);
        });
    });

    // Viewport Toggle Logic
    const viewDesktop = document.getElementById('view-desktop');
    const viewMobile = document.getElementById('view-mobile');
    const previewChassis = document.getElementById('email-preview-chassis');
    const dimensionLabel = document.getElementById('dimension-label');

    viewDesktop.addEventListener('click', () => {
        viewDesktop.classList.add('active');
        viewMobile.classList.remove('active');
        previewChassis.className = 'desktop-view';
        dimensionLabel.textContent = 'Desktop View (100%)';
    });

    viewMobile.addEventListener('click', () => {
        viewMobile.classList.add('active');
        viewDesktop.classList.remove('active');
        previewChassis.className = 'mobile-view';
        dimensionLabel.textContent = 'Mobile View (375px)';
    });

    // Toast Notification helper
    const toast = document.getElementById('toast');
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Export HTML Template Logic (compiling standalone email)
    const exportHtmlBtn = document.getElementById('export-html-btn');
    exportHtmlBtn.addEventListener('click', () => {
        // Theme color definitions for inline code export
        const colors = {
            violet: { primary: '#7c3aed', secondary: '#c084fc', bg: '#f3e8ff' },
            teal: { primary: '#0891b2', secondary: '#22d3ee', bg: '#ecfeff' },
            sunset: { primary: '#ea580c', secondary: '#fb923c', bg: '#ffefff' },
            emerald: { primary: '#059669', secondary: '#34d399', bg: '#d1fae5' }
        };

        const activeColors = colors[currentAccent];
        const isDark = htmlElement.getAttribute('data-theme') === 'dark';

        const logoText = inputLogo.value.toUpperCase();
        const welcomeText = inputWelcome.value;
        const bodyText = inputBody.value;
        const ctaLabel = inputCtaText.value;

        // Compose HTML email code using standard, highly-compatible tables and inline styles
        const standaloneEmailHTML = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>${welcomeText}</title>
    <style>
        @media only screen and (max-width: 600px) {
            .mobile-stack {
                display: block !important;
                width: 100% !important;
                box-sizing: border-box !important;
            }
            .features-cell {
                padding: 10px 0 !important;
            }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${isDark ? '#0b0f19' : '#f1f5f9'}; font-family: Arial, sans-serif;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="padding: 40px 0;">
        <tr>
            <td align="center">
                <!-- Wrapper Box -->
                <table width="600" border="0" cellspacing="0" cellpadding="0" style="width: 600px; background-color: ${isDark ? '#111827' : '#ffffff'}; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
                    <!-- Header -->
                    <tr>
                        <td style="padding: 24px 32px; background-color: ${isDark ? '#0b0f19' : '#f8fafc'}; border-bottom: 1px solid ${isDark ? '#1f2937' : '#e2e8f0'};">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td>
                                        <div style="font-size: 20px; font-weight: bold; color: ${isDark ? '#ffffff' : '#1e293b'}; letter-spacing: 1.5px;">${logoText}</div>
                                        <div style="font-size: 11px; color: ${isDark ? '#9ca3af' : '#64748b'}; text-transform: uppercase; letter-spacing: 1px; margin-top: 2px;">Official Newsletter</div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Banner -->
                    <tr>
                        <td style="padding: 0;">
                            <!-- Note: Replace this with absolute URL of hosted banner for production -->
                            <img src="email_banner.png" alt="Hero Banner" width="600" style="width: 100%; max-width: 600px; display: block;" border="0">
                        </td>
                    </tr>

                    <!-- Body Content -->
                    <tr>
                        <td style="padding: 36px 32px;">
                            <h2 style="font-size: 24px; font-weight: bold; color: ${isDark ? '#ffffff' : '#1e293b'}; margin: 0 0 16px 0; line-height: 1.3;">${welcomeText}</h2>
                            <p style="font-size: 15px; color: ${isDark ? '#9ca3af' : '#475569'}; line-height: 1.6; margin: 0 0 32px 0;">${bodyText}</p>
                            
                            <!-- Features Section -->
                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 36px;">
                                <tr>
                                    <!-- Column 1 -->
                                    <td width="30%" valign="top" class="mobile-stack" style="padding: 12px; background-color: ${isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc'}; border: 1px solid ${isDark ? 'rgba(255,255,255,0.06)' : '#e2e8f0'}; border-radius: 8px; text-align: center;">
                                        <div style="width: 36px; height: 36px; border-radius: 50%; background-color: ${activeColors.bg}; color: ${activeColors.primary}; line-height: 36px; font-size: 18px; margin: 0 auto 8px auto; font-weight: bold;">⚡</div>
                                        <div style="font-size: 13px; font-weight: bold; color: ${isDark ? '#ffffff' : '#1e293b'}; margin-bottom: 4px;">Instant Sync</div>
                                        <div style="font-size: 11px; color: ${isDark ? '#9ca3af' : '#64748b'}; line-height: 1.4;">Multi-cloud clusters update live.</div>
                                    </td>
                                    <td width="5%" class="mobile-stack" style="padding: 0 5px;"></td>
                                    <!-- Column 2 -->
                                    <td width="30%" valign="top" class="mobile-stack" style="padding: 12px; background-color: ${isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc'}; border: 1px solid ${isDark ? 'rgba(255,255,255,0.06)' : '#e2e8f0'}; border-radius: 8px; text-align: center;">
                                        <div style="width: 36px; height: 36px; border-radius: 50%; background-color: ${activeColors.bg}; color: ${activeColors.primary}; line-height: 36px; font-size: 18px; margin: 0 auto 8px auto; font-weight: bold;">🛡️</div>
                                        <div style="font-size: 13px; font-weight: bold; color: ${isDark ? '#ffffff' : '#1e293b'}; margin-bottom: 4px;">Total Security</div>
                                        <div style="font-size: 11px; color: ${isDark ? '#9ca3af' : '#64748b'}; line-height: 1.4;">Key locks and double keys.</div>
                                    </td>
                                    <td width="5%" class="mobile-stack" style="padding: 0 5px;"></td>
                                    <!-- Column 3 -->
                                    <td width="30%" valign="top" class="mobile-stack" style="padding: 12px; background-color: ${isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc'}; border: 1px solid ${isDark ? 'rgba(255,255,255,0.06)' : '#e2e8f0'}; border-radius: 8px; text-align: center;">
                                        <div style="width: 36px; height: 36px; border-radius: 50%; background-color: ${activeColors.bg}; color: ${activeColors.primary}; line-height: 36px; font-size: 18px; margin: 0 auto 8px auto; font-weight: bold;">📈</div>
                                        <div style="font-size: 13px; font-weight: bold; color: ${isDark ? '#ffffff' : '#1e293b'}; margin-bottom: 4px;">AI Analytics</div>
                                        <div style="font-size: 11px; color: ${isDark ? '#9ca3af' : '#64748b'}; line-height: 1.4;">Smart log recommendations.</div>
                                    </td>
                                </tr>
                            </table>

                            <!-- CTA -->
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td align="center">
                                        <a href="https://auratech.io" target="_blank" style="background-color: ${activeColors.primary}; color: #ffffff; padding: 14px 30px; text-decoration: none; font-size: 15px; font-weight: bold; border-radius: 6px; display: inline-block; box-shadow: 0 4px 10px rgba(0,0,0,0.15);">${ctaLabel}</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="padding: 32px; background-color: ${isDark ? '#0b0f19' : '#f8fafc'}; border-top: 1px solid ${isDark ? '#1f2937' : '#e2e8f0'}; text-align: center;">
                            <div style="margin-bottom: 16px;">
                                <span style="display: inline-block; margin: 0 8px; color: ${isDark ? '#9ca3af' : '#64748b'}; font-size: 18px;">🐦</span>
                                <span style="display: inline-block; margin: 0 8px; color: ${isDark ? '#9ca3af' : '#64748b'}; font-size: 18px;">🐙</span>
                                <span style="display: inline-block; margin: 0 8px; color: ${isDark ? '#9ca3af' : '#64748b'}; font-size: 18px;">💼</span>
                                <span style="display: inline-block; margin: 0 8px; color: ${isDark ? '#9ca3af' : '#64748b'}; font-size: 18px;">🌐</span>
                            </div>
                            <p style="font-size: 12px; color: ${isDark ? '#6b7280' : '#64748b'}; line-height: 1.6; margin: 0 0 12px 0;">
                                Aura Technologies Inc., 100 Pine Street, San Francisco, CA 94111<br>
                                Support: <a href="mailto:support@auratech.io" style="color: ${activeColors.primary}; text-decoration: none;">support@auratech.io</a>
                            </p>
                            <p style="font-size: 11px; color: ${isDark ? '#6b7280' : '#64748b'}; margin: 0;">
                                <a href="#" style="color: ${activeColors.primary}; text-decoration: none;">Unsubscribe</a> | <a href="#" style="color: ${activeColors.primary}; text-decoration: none;">Update Preferences</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

        navigator.clipboard.writeText(standaloneEmailHTML).then(() => {
            showToast('HTML Template Copied to Clipboard!');
        }).catch(err => {
            console.error('Failed to copy html: ', err);
            showToast('Copying failed, check console!');
        });
    });
});
