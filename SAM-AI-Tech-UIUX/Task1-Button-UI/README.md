# Glassmorphic Button Library (Task 1)

A premium, interactive button component library interface showcasing five button designs across multiple interaction states with custom styling options.

## Features

- **Glassmorphic Styling:** Sleek background blurs (`backdrop-filter`), thin semi-transparent borders, and soft dual-layered dropshadows.
- **Theme Toggle:** Native Dark and Light mode support that matches colors dynamically.
- **Forced State Matrix:** Visual showcase displaying real interactive buttons side-by-side with forced states (Normal, Hover, Pressed, Disabled) for comparison.
- **Dynamic Click Ripple:** Pure CSS & JS calculations creating fluid, expanding ripple animations relative to the exact cursor click coordinates.
- **Interactive Sandbox Playground:** A customized panel enabling developers to edit button labels, roundness, blur radius, click effects, and disabled states with real-time CSS/HTML export snippets.

## Button Types

1. **Login (`btn-login`):** Clean transparent border-glow style. Turns solid white-glass on hover.
2. **Sign Up (`btn-signup`):** Vibrant violet/blue mesh gradient accent button.
3. **Buy Now (`btn-buynow`):** High-contrast amber/rose warm gradient for prominent CTA.
4. **Submit (`btn-submit`):** Cool cyan/emerald dynamic glass button.
5. **Cancel (`btn-cancel`):** Low-contrast warm warning button with soft crimson haze.

## Animations

- **Ripple Animation (`@keyframes ripple-animation`):** Creates expanding light discs that scale and fade away cleanly relative to the click point.
- **Hover Slide-Up:** Buttons lift by `2px` and intensify their background glowing states when hovered.
- **Press Squash:** Buttons scale down or sink when clicked (`transform: translateY(1px)`) to provide tangible tactile feedback.

## How to Run the Project

1. Open the `/Task1-Button-UI` directory.
2. Open `index.html` directly in any web browser (Chrome, Firefox, Safari, Edge, etc.) or serve it using a local development server (such as Live Server in VS Code).
3. Interact with the button matrix and use the controls panel in the customizer workspace to copy CSS snippets.
