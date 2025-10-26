# 💍 Wedding Website

A beautiful, modern, and responsive wedding website built with HTML, CSS, JavaScript, and Bootstrap 5. This elegant template includes smooth animations, a countdown timer, photo gallery, RSVP form, and more!

## ✨ Features

- **Responsive Design**: Fully responsive and mobile-friendly
- **Bootstrap 5**: Modern UI components and grid system
- **Smooth Animations**: AOS (Animate On Scroll) library integration
- **Countdown Timer**: Live countdown to the wedding day
- **Photo Gallery**: Beautiful image gallery with lightbox effect
- **Video Section**: Embedded video support (YouTube, Vimeo, etc.)
- **RSVP Form**: Interactive form for guest responses
- **Smooth Scrolling**: Enhanced navigation experience
- **Modern Design**: Elegant color scheme and typography
- **Custom Styling**: Beautiful custom CSS with animations
- **Interactive Elements**: Hover effects, parallax scrolling, and more

## 🎨 Color Scheme

The website uses an elegant gold and brown color palette:

- Primary: `#c9a96e` (Gold)
- Secondary: `#8b7355` (Brown)
- Accent: `#e8d5c0` (Light Gold)
- Dark Text: `#2c2c2c`
- Light Background: `#f9f7f5`

## 📁 Project Structure

```
wedding-white/
│
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## 🚀 Getting Started

### Quick Start

1. Download or clone the repository
2. Open `index.html` in your web browser
3. Customize the content for your wedding!

### Customization Guide

#### 1. **Update Wedding Information**

In `index.html`, update the following:

- **Couple Names**: Search for "Benjamin & Thelma" and replace with your names
- **Wedding Date**: Update the date in line with `December 6, 2025`
- **Hero Background**: Change the background image URL in the hero section

#### 2. **Update Countdown Timer**

In `script.js`, find and update the wedding date:

```javascript
const weddingDate = new Date("2025-12-06T15:00:00").getTime();
```

Change to your wedding date and time.

#### 3. **Update Your Story**

In `index.html`, find the "Our Love Story" section and update:

- How We Met text
- The First Date text
- The Proposal text

#### 4. **Update Images**

Replace the Unsplash placeholder images with your own:

- **Hero Background**: `.hero-section` background image
- **Story Images**: Three story section images
- **Gallery Images**: Six gallery images
- **RSVP Background**: Background image in RSVP section

Example:

```html
<img src="your-image-path.jpg" alt="Description" />
```

#### 5. **Update Video**

Replace the YouTube video embed with your own:

```html
<iframe src="https://www.youtube.com/embed/YOUR-VIDEO-ID" ...></iframe>
```

#### 6. **Update Wedding Details**

In `index.html`, update the ceremony and reception information:

- Location names
- Addresses
- Times
- Google Maps links

#### 7. **Customize Colors**

In `styles.css`, update the CSS variables at the top:

```css
:root {
  --primary-color: #c9a96e; /* Your primary color */
  --secondary-color: #8b7355; /* Your secondary color */
  --accent-color: #e8d5c0; /* Your accent color */
}
```

#### 8. **Update Social Media Links**

In the footer section, add your social media profile links:

```html
<a href="your-instagram-url" class="social-link">
  <i class="fab fa-instagram"></i>
</a>
```

## 📋 Sections Included

1. **Navigation Bar** - Sticky navigation with smooth scrolling
2. **Hero Section** - Full-screen hero with names, date, and countdown
3. **Our Story** - Three-part love story with images
4. **Video Section** - Embedded video showcase
5. **Gallery** - Photo gallery with lightbox
6. **Wedding Details** - Ceremony and reception information
7. **RSVP Form** - Guest response form
8. **Footer** - Social links and copyright

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript (ES6+)** - Interactive functionality
- **Bootstrap 5.3** - Responsive framework
- **AOS Library** - Scroll animations
- **Font Awesome 6** - Icon library
- **Google Fonts** - Custom typography
  - Great Vibes (Script font)
  - Playfair Display (Serif font)
  - Lato (Sans-serif font)

## 🎯 Key Features Explained

### Countdown Timer

Automatically counts down to your wedding day with days, hours, minutes, and seconds. Updates in real-time!

### Photo Gallery Lightbox

Click any gallery image to view it in a full-screen lightbox. Close with the X button, clicking outside, or pressing Escape.

### RSVP Form

Collects guest information including:

- Name
- Email
- Attendance confirmation
- Number of guests
- Dietary restrictions

_Note: The form currently shows a success message. To actually collect responses, you'll need to integrate with a backend service or form handler like:_

- Formspree
- Google Forms
- EmailJS
- Custom backend API

### Smooth Scrolling

Navigation links smoothly scroll to sections. The navigation bar highlights the current section as you scroll.

### Animations

- **Scroll animations** using AOS library
- **Hover effects** on cards and images
- **Parallax effect** on hero section
- **Smooth transitions** throughout

### Easter Egg 🎉

Double-click on the couple's names in the hero section for a fun confetti animation!

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Tips for Hosting

### Free Hosting Options:

1. **GitHub Pages**

   - Free hosting from GitHub
   - Perfect for static websites
   - Custom domain support

2. **Netlify**

   - Drag and drop deployment
   - Automatic SSL certificate
   - Custom domain support

3. **Vercel**

   - Fast deployment
   - Great performance
   - Free SSL

4. **Firebase Hosting**
   - Google's hosting platform
   - Fast and secure
   - Easy deployment

### Deployment Steps (GitHub Pages):

1. Create a GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch as source
5. Your site will be live at `username.github.io/repository-name`

## 💡 Customization Tips

1. **Add More Sections**: Copy and paste existing sections, update IDs, and add to navigation
2. **Change Fonts**: Replace Google Fonts links in HTML and update CSS font variables
3. **Add Music**: Add background music with an audio player
4. **Add RSVP Backend**: Integrate with services like Formspree or EmailJS
5. **Add Registry Links**: Add links to your gift registry in the details section
6. **Add Hotel Information**: Expand the accommodations card with specific hotel details
7. **Add Timeline**: Create a timeline of the wedding day events

## 🐛 Troubleshooting

### Images not loading?

- Check image URLs are correct
- Ensure images are in the correct directory
- Check file extensions (.jpg, .png, etc.)

### Countdown not working?

- Check the date format in script.js
- Ensure the date is in the future
- Check browser console for errors

### Animations not working?

- Ensure AOS library is loaded
- Check internet connection (CDN links)
- Verify AOS.init() is called

### Form not submitting?

- The form currently only shows a success message
- Integrate with a form backend to actually receive submissions

## 📝 License

This template is free to use for personal wedding websites. Feel free to customize it to match your wedding theme!

## 🤝 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section
2. Review the customization guide
3. Check browser console for error messages
4. Ensure all CDN links are accessible

## 🎊 Final Checklist Before Launch

- [ ] Update couple names everywhere
- [ ] Set correct wedding date in HTML and JS
- [ ] Replace all placeholder images
- [ ] Update ceremony and reception details
- [ ] Add correct Google Maps links
- [ ] Update video embed
- [ ] Test on mobile devices
- [ ] Test all navigation links
- [ ] Test RSVP form
- [ ] Update social media links
- [ ] Check all text for typos
- [ ] Test countdown timer
- [ ] Test image gallery lightbox
- [ ] Choose hosting platform
- [ ] Register domain (optional)
- [ ] Deploy website
- [ ] Test live website
- [ ] Share with guests!

---

## 💖 Congratulations on your upcoming wedding! 💖

Made with ❤️ for Benjamin & Thelma (and your special day!)
