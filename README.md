# Neon — Global Trade Website

A responsive corporate website for Neon Global Trade, focused on international trade, import and export services, procurement, and logistics coordination.

Built with HTML5, CSS3, and Vanilla JavaScript, the website features 17 homepage sections, interactive enquiry forms, responsive navigation, and a consistent corporate design system.

## Technology Stack

- **HTML5** — Semantic page structure and native form elements.
- **CSS3** — Custom properties, Grid, Flexbox, responsive layouts and animations.
- **Vanilla JavaScript** — Navigation, interactive components and form validation.
- **Google Fonts** — Manrope.

No framework, package installation or build step is required.

## Key Features

- Responsive corporate homepage with consistent orange-and-white branding.
- Fixed navigation header with a collapsible mobile menu.
- Background hero video with playback controls.
- Product portfolio, procurement services and logistics presentations.
- Trade enquiry form with transport mode selection and context-aware links from product and service sections.
- Feedback dialog with optional publication consent.
- Client-side form validation and inline status messages.
- Scroll-reveal animations and reduced-motion support.
- Dedicated Privacy Policy and Terms of Use pages.

## Homepage Sections

1. Corporate Header & Navigation
2. Global Trade Hero Section
3. Our Comprehensive Services
4. Explore Our Global Product Portfolio
5. Procurement Solutions
6. Why Choose Our Procurement Network?
7. Documentation & Compliance
8. Customs & Trade Compliance
9. Quality Assurance
10. End-to-End Logistics Supply Chain Operations
11. How Neon Global Trade Works
12. Warehousing & Distribution
13. Global Buyers & Suppliers
14. Why Businesses Choose Neon
15. Trusted by Businesses Worldwide
16. Global Business Enquiry & Call to Action
17. Corporate Footer

## Design and Accessibility

The design uses orange, white, warm off-white and neutral text colours, with shared design tokens, consistent spacing and reusable components. Responsive layouts adapt to desktop, tablet and mobile screen sizes.

Accessibility features include semantic landmarks, a skip-to-content link, labelled form controls, visible keyboard focus indicators, reduced-motion preferences and a native feedback dialog with Escape-to-close and focus restoration.

These features are implemented in the source code; comprehensive accessibility conformance testing has not been performed.

## Project Structure

```text
neon/
├── index.html             # Main homepage
├── css/
│   ├── styles.css         # Shared styles and design tokens
│   └── home.css           # Homepage layouts and responsive styles
├── js/
│   └── main.js            # Interactive behavior and form validation
├── assets/
│   ├── icons/             # Logo and favicon
│   ├── images/            # Optimized WebP imagery
│   └── videos/            # Hero background video
├── pages/
│   ├── privacy-policy.html
│   ├── terms-of-use.html
│   ├── about-us.html
│   ├── products.html
│   ├── services.html
│   ├── global-network.html
│   └── contact.html
└── README.md
```

The homepage and legal pages are complete. By design, project scope focuses on the homepage experience; the five primary navigation subpages are intentionally minimal heading-only pages with synchronized shared header and footer components.

## Running Locally

From the project root, start a static server:

```bash
python3 -m http.server 5500
```

Open [http://localhost:5500](http://localhost:5500) in your browser. Alternatively, use the Live Server extension in VS Code.

## Form Functionality and Limitations

This project is a static frontend demonstration. No backend API, database or live submission service is connected.

- **Trade enquiry:** Validates required fields and email format, preserves entered values and displays a transparent inline status notice. No recipient email or submission endpoint is configured.
- **Feedback:** Validates required fields and email format, includes an optional publication consent checkbox and preserves entered values. Feedback and consent are not transmitted or stored by the application.

Both forms clearly indicate that online submissions are unavailable rather than claiming successful delivery.

The site does not implement first-party analytics or tracking scripts. Google Fonts is loaded externally.

## Asset Credits

- **Logo and icons:** Custom SVG artwork and inline SVG icons.
- **Product and service imagery:** AI-generated images optimized to WebP during development.
- **Hero video:** Free stock footage from [Pexels](https://www.pexels.com/license/), used under the Pexels License.
- **Fonts:** [Manrope](https://fonts.google.com/specimen/Manrope), distributed under the SIL Open Font License.
