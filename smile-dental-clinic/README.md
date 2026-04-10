# Smile Dental Clinic Website

Welcome to the codebase for the Smile Dental Clinic website! This project is built using pure HTML, CSS, and Vanilla JavaScript, making it fast, lightweight, and easy to maintain.

## 🚀 Getting Started

Since this project does not use a backend, npm, or a build step, getting started is extremely simple.

1. **Open the project**: Simply double-click `index.html` to open it in your web browser.
2. **Local Server (Optional but Recommended)**: For the best experience (especially for loading local assets smoothly or using live reload), open this folder in VS Code and use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.

## 📁 File Structure Configuration

- `index.html` - The complete semantic structure of the website. Includes SEO tags, JSON-LD Schema, and links to styles/scripts.
- `style.css` - Custom CSS properties, Grid/Flexbox layouts, and scroll animations. It uses a mobile-first responsive approach.
- `script.js` - Handles interactive logic: mobile navigation, smooth scrolling, stat counters, IntersectionObserver animations, and form validation/submission security.

## 🖼️ Replacing Images

The `images/` directory contains placeholder files with exact names expected by the code. To replace them, just drag and drop your actual images into the `images/` folder and overwrite the existing placeholders:

- `logo.png` - Place your real logo here.
- `doctor.jpg` - Replace with a real photo of Dr. Ganesh.
- `hero-bg.jpg` - The background image for the top section.
- `patient-avatar.jpg` - Image for reviews/patient badges.
- `service-whitening.jpg`, `service-braces.jpg`, `service-rootcanal.jpg` - Replace with relevant service images.

## 🛡️ Security Features

We have implemented frontend security best practices:
1. **No Secrets Exposed**: There are no API keys. Form data is securely pushed directly to WhatsApp and Email mechanisms (`wa.me` and `mailto:`).
2. **Rate Limiting**: Users can only submit the form once every 60 seconds (managed via `localStorage`).
3. **Honeypot Trap**: A hidden input field catches automated spam bots. If a bot fills it out, the script silently blocks the submission.
4. **Input Sanitization**: We strip basic HTML `<` and `>` tags using Regular Expressions before data formatting.

## 📞 Updating Contact Details

If you need to change the WhatsApp number or email:
- Open `script.js`.
- Search for `clinicPhone` (update to format: `919392320207` WITHOUT the `+`).
- Search for `clinicEmail` (update the string).
- In `index.html`, update the floating WhatsApp button `href` and the Emergency Section `href`.
