# Nomad Hospitality Group Website

A professional, responsive multi-page website for Nomad Hospitality Group built with vanilla HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Multi-page Navigation**: Home, About, Portfolio, Contact, and Login pages
- **Firebase Authentication**: Google Sign-In and Email/Password authentication
- **Google Maps Integration**: Embedded map with directions link
- **Contact Form**: Client-side validation and form handling
- **Modern UI**: Clean, minimal design with smooth transitions

## File Structure

```
NomadHospitality/
├── index.html              # Home/Landing page
├── about.html              # About + Team page
├── portfolio.html           # Brand Portfolio page
├── contact.html             # Contact page with Google Maps
├── login.html               # Login/Authentication page
├── css/
│   ├── style.css           # Base styles, typography, colors
│   ├── components.css      # Reusable components (nav, cards, forms)
│   └── responsive.css      # Media queries for responsive design
├── js/
│   ├── main.js             # Navigation, smooth scrolling
│   ├── form.js             # Contact form validation
│   ├── login.js            # Firebase authentication
│   └── firebase-config.js  # Firebase configuration
└── images/
    ├── logo/               # Company logo
    ├── brands/             # Brand logos (8 brands)
    ├── team/               # Team member photos (optional)
    └── backgrounds/        # Background images
```

## Setup Instructions

### 1. Firebase Configuration

The Firebase configuration is already set up in `js/firebase-config.js`. To enable authentication:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: `littlenomadshospitality`
3. Enable Authentication:
   - Go to **Authentication** → **Sign-in method**
   - Enable **Google** provider
   - Enable **Email/Password** provider

### 2. Local Development

1. Open the project in a web server (Firebase requires HTTPS or localhost)
2. For local testing, you can use:
   - Python: `python -m http.server 8000`
   - Node.js: `npx http-server`
   - VS Code Live Server extension

### 3. Deployment

The website can be deployed to:
- Firebase Hosting
- Netlify
- Vercel
- Any static hosting service

## Pages

### Home Page (`index.html`)
- Hero section with tagline
- Statistics banner (2 Partners, 8 Investments, 28 Employees, 100% Success)
- 6 Business segments overview

### About Page (`about.html`)
- Company mission and vision
- Business segments detail
- Team members grid (8 team members)

### Portfolio Page (`portfolio.html`)
- POST-COVID PORTFOLIO header
- 8 brand showcase cards:
  - X Private Estate
  - CheckInn Express
  - Nomad MM2H
  - Marco Polo (VIP Travel Concierge)
  - JetX by Nomad Hospitality Group
  - Pinnacles 101
  - The Little Nomad Tour Company
  - Success Mentors

### Contact Page (`contact.html`)
- Google Maps integration
- Two-column layout with contact information and form
- Social media links

### Login Page (`login.html`)
- Google Sign-In
- Email/Password authentication
- Sign up functionality
- Password reset

## Technologies Used

- HTML5
- CSS3 (with CSS Custom Properties)
- Vanilla JavaScript (ES6+)
- Firebase Authentication
- Google Maps API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Nomad Hospitality Group. All rights reserved.

