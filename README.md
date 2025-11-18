# ImpactOrtho Location Page

A professional, responsive location page for ImpactOrtho orthodontic practice.

## Features

### 📍 Location Information
- Complete address and contact details
- Office hours with current day highlighting
- Real-time office status (open/closed)
- Phone, fax, and email contact options

### 🗺️ Interactive Map
- Embedded Google Maps integration
- Direct "Get Directions" links
- Mobile-friendly map interaction

### 🚗 Directions & Accessibility
- Detailed driving directions
- Parking information
- Public transit options
- Accessibility features

### 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Print-friendly layout

### ✨ Interactive Features
- Smooth scroll navigation
- Office status indicator
- Back-to-top button
- Animated elements on scroll
- Click tracking for analytics

## File Structure

```
ImpactOrtho/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # Interactive features
└── README.md           # Documentation
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript** - Interactive functionality
- **Font Awesome** - Icons
- **Google Maps** - Location mapping

## Customization

### Update Contact Information

Edit the following in `index.html`:

1. **Address** (lines 42-46):
```html
<p>123 Smile Boulevard<br>
Suite 200<br>
Healthcare Plaza<br>
Cityville, ST 12345</p>
```

2. **Phone Numbers** (lines 76-78):
```html
<p><i class="fas fa-phone-alt"></i> <a href="tel:+15551234567">(555) 123-4567</a></p>
<p><i class="fas fa-fax"></i> (555) 123-4568</p>
```

3. **Email** (line 79):
```html
<p><i class="fas fa-envelope"></i> <a href="mailto:info@impactortho.com">info@impactortho.com</a></p>
```

### Update Office Hours

Edit hours in `index.html` (lines 56-73) and update the logic in `script.js` (lines 24-30) to match your schedule.

### Update Map Location

Replace the Google Maps embed URL in `index.html` (line 96) with your actual location:

1. Go to [Google Maps](https://maps.google.com)
2. Search for your address
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL
5. Replace the existing src in index.html

### Color Scheme

Modify colors in `style.css` (lines 2-8):

```css
:root {
    --primary-color: #0066cc;      /* Main blue */
    --secondary-color: #00a8e8;    /* Light blue */
    --accent-color: #ff6b35;       /* Orange accent */
    --dark-color: #1a1a2e;         /* Dark gray */
    --light-color: #f8f9fa;        /* Light background */
}
```

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized CSS with minimal dependencies
- Async loading for external resources
- Efficient JavaScript with event delegation
- Mobile-optimized images and interactions

## Accessibility

- ARIA labels for interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios for text

## Future Enhancements

- [ ] Add multiple location support
- [ ] Integrate appointment booking system
- [ ] Add patient testimonials section
- [ ] Implement multi-language support
- [ ] Add virtual tour feature
- [ ] Connect to analytics platform

## License

© 2024 ImpactOrtho. All rights reserved.

## Support

For questions or support, contact: info@impactortho.com
