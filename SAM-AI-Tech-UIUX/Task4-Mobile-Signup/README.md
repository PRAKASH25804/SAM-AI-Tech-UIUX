# Mobile App Signup/Login Flow (Task 4)

A responsive, mobile-first authorization and verification portal displayed inside a realistic physical smartphone mockup shell. Features glassmorphic cards, sliding page transitions, and comprehensive client-side form validations.

## Flow Layout Pages

1. **Login Page:** Standard login page verifying email format and password lengths. Includes password hide/show eye buttons and quick navigation links.
2. **Signup Page:** Registration portal requiring username, email, password strength checks, and confirmation matchers.
3. **Forgot Password:** Recovery workflow asking for the user's email to dispatch a verification token.
4. **OTP Verification:** Four-split security box input simulating code matching. Default verify code is **`1234`**. Includes auto-focus movements and a 30s countdown resend timer.
5. **Profile Page:** User dashboard summary highlighting account metadata (name, email, verification stamps, and active session log-outs).

## Key Features

- **Device Mockup Interface:** Centered smartphone bezel frame with side volume buttons, speakers, and camera notches for desktop devices, shifting automatically to borderless fluid fullscreen on mobile viewports.
- **Form Validations:** Matches standard RFC email regex patterns, password counts, and password strength checks.
- **Dynamic Password Strength Meter:** Tracks letters, numbers, casing, and special characters live to scale a red (weak), orange (medium), or green (strong) bar.
- **Fluid Routing Animations:** Screens slide out to the left and fade in from the right when navigating to simulate standard iOS/Android push-pop transitions.
- **Autofocus OTP Matrix:** Inputs listen to keystrokes to auto-focus the next grid cell, or focus previous cells on backspace.

## How to Run the Project

1. Navigate to the `/Task4-Mobile-Signup` folder.
2. Double-click `index.html` or serve it via a local development server.
3. Perform test validations:
   - Try to enter an invalid email format or short passwords to see red error alerts.
   - Type in the register password to see the strength bar animate.
   - Submit the signup form to land on the OTP screen.
   - Enter **`1234`** as the verification code to enter the profile dashboard.
