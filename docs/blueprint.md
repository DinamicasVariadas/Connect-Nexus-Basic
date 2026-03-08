# **App Name**: ConnectNexus

## Core Features:

- Firebase Authentication System: Robust user authentication, including login, registration, and password recovery using email and password via Firebase Authentication.
- Secure Protected Routing: Implement guarded routes to ensure only authenticated users can access the membership dashboard and module content.
- Interactive Membership Dashboard: A visually appealing dashboard displaying 5 distinct modules, each represented by a card or list item with an icon/image.
- Module Progress Tracking: Utilize Firebase Firestore to store and update user progress, such as which modules have been viewed or completed.
- AI-Powered Learning Path Suggester: An AI tool that suggests the next most relevant module or learning resource to the user based on their historical progress and engagement within the platform.
- Responsive Design for All Devices: Ensure the application is fully responsive and optimized for seamless viewing and interaction across mobile and desktop devices.
- Developer-Friendly Structure: An organized folder structure and inline comments will guide developers on customizing texts, colors, and other design elements.

## Style Guidelines:

- Color scheme: Dark mode to achieve a modern, impactful aesthetic reminiscent of Discord. Subtle, smooth gradients are used strategically.
- Primary interactive color: A vibrant yet refined red (#EB3232) is chosen for primary actions, buttons, and highlight elements. This provides a strong visual anchor against the dark background.
- Background color: A deep charcoal grey (#262323) serves as the main background, providing excellent contrast for lighter text and accent colors, fitting the requested 'Preto'.
- Accent color: A desaturated magenta-purple (#A3296B) is used for secondary UI elements, subtle gradients, and graphical embellishments to add depth and sophistication without competing with the primary red. White is used extensively for text to fulfill the 'Branco' request.
- Headline font: 'Poppins', a geometric sans-serif, is recommended for its contemporary and precise appearance, ideal for impactful titles and calls to action.
- Body font: 'Inter', a grotesque-style sans-serif, is chosen for body text, offering excellent readability and a modern, neutral feel that complements the 'Poppins' headlines.
- Modern, minimalist icons with either a thin line or solid style. Icons will be consistently designed to maintain visual harmony with the dark theme and clean layout, especially for module representation.
- Layout employs Tailwind CSS utilities to create a clean, card-based interface for modules. Strategic use of `backdrop-filter` creates a soft blur effect on relevant UI components, enhancing the 'Discord-like' visual impact and depth.
- Subtle and fluid animations are incorporated for page transitions and interactive elements, ensuring a smooth and engaging user experience that enhances navigation without distraction.