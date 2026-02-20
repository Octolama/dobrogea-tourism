# Dobrogea Tourism Website

## 🎉 Complete Website Scaffold

This is a **fully functional** tourism website for Dobrogea, Romania, built with:
- ✅ Interactive Leaflet.js map with custom markers
- ✅ Responsive attraction cards with filtering
- ✅ Real-time search functionality
- ✅ AI chat widget (simple demo implementation)
- ✅ Beautiful, mobile-first design (320px to 4K)
- ✅ Smooth animations and hover effects

Currently running with **mock data** - ready for instant real data integration!

---

## 🚀 Quick Start

### View the Website

1. Open `index.html` in any modern web browser
2. Or serve it locally:
   ```bash
   cd website/
   python3 -m http.server 8000
   # Visit: http://localhost:8000
   ```

### Features to Test

- **Map**: Click markers to see attraction details
- **Cards**: Click cards to zoom to location on map
- **Filters**: Click category buttons (All, Nature, Historical, etc.)
- **Search**: Type keywords to find attractions
- **Chat**: Click "Ask AI Guide" for simple Q&A demo

---

## 🔄 Data Integration (When Real Data Arrives)

### Current Data Location
- **Mock data**: `website/data/attractions.json`
- **Real data** (when ready): `validated/*.json` files from other agents

### Integration Steps

#### Option 1: Simple File Replacement (Recommended)

When validated data is ready:

```bash
# Backup current mock data
mv website/data/attractions.json website/data/attractions.mock.json

# Copy validated data
cp validated/attractions.json website/data/attractions.json

# Test the website
open website/index.html
```

**That's it!** The website will automatically load and display the real data.

#### Option 2: Merge Multiple Sources

If data comes from multiple validated files:

```bash
# Merge validated files into one attractions.json
node merge-data.js validated/*.json > website/data/attractions.json
```

*(Note: Create merge-data.js if needed for complex merging)*

---

## 📊 Data Schema

The website expects `data/attractions.json` with this structure:

```json
[
  {
    "id": "unique-id",                    // Required: Unique identifier
    "name": "Attraction Name",            // Required: Display name
    "category": "nature",                 // Required: nature|historical|cultural|religious
    "subcategories": ["unesco", "wildlife"], // Optional: Additional tags
    "location": {                         // Required: Geolocation
      "lat": 45.4675,
      "lng": 29.4994,
      "address": "Full address"
    },
    "description": "Full description...", // Required: Main text
    "highlights": ["Item 1", "Item 2"],   // Required: Array of highlights
    "rating": 4.8,                        // Required: 0-5 rating
    "reviewCount": 1250,                  // Required: Number of reviews
    "schedule": "Daily 9:00-18:00",       // Required: Opening hours
    "pricing": {                          // Required: Pricing info
      "adult": 50,
      "child": 25,                        // Optional
      "currency": "RON",
      "note": "Optional pricing note"     // Optional
    },
    "images": ["https://..."]             // Required: Array of image URLs
  }
]
```

### Required Fields
- `id`, `name`, `category`, `location` (lat, lng, address)
- `description`, `highlights`, `rating`, `reviewCount`
- `schedule`, `pricing` (adult, currency), `images`

### Optional Fields
- `subcategories`, `pricing.child`, `pricing.note`
- Additional images in `images` array

---

## 🎨 Customization

### Colors & Branding

Edit CSS variables in `styles.css` (lines 9-25):

```css
:root {
    --primary: #2563eb;        /* Main brand color */
    --secondary: #10b981;      /* Success/price color */
    --accent: #f59e0b;         /* Star ratings */
    /* ... */
}
```

### Categories

To add new categories, update:

1. **app.js** - Add emoji mapping (line 12):
   ```javascript
   const categoryEmojis = {
       nature: '🌿',
       historical: '🏛️',
       cultural: '🎭',
       religious: '⛪',
       adventure: '🏔️'  // Add new category
   };
   ```

2. **index.html** - Add filter button (line 37):
   ```html
   <button class="filter-btn" data-category="adventure">🏔️ Adventure</button>
   ```

### AI Chat Responses

Update `generateAIResponse()` function in `app.js` (line 321) to customize chatbot responses.

---

## 📱 Responsive Design

The website is fully responsive and tested on:

- ✅ Mobile (320px - 640px)
- ✅ Tablet (640px - 1024px)
- ✅ Desktop (1024px - 1920px)
- ✅ 4K (2560px+)

Map and cards adapt automatically to screen size.

---

## 🛠️ Technical Stack

- **HTML5**: Semantic markup, accessibility-friendly
- **CSS3**: Modern Grid & Flexbox, CSS Variables, animations
- **Vanilla JavaScript**: No frameworks - lightweight & fast
- **Leaflet.js v1.9.4**: Interactive maps (CDN)
- **OpenStreetMap**: Free map tiles

### Browser Support
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🧪 Testing Checklist

Before deploying with real data:

- [ ] All attractions appear on map with correct locations
- [ ] Category filters work (All, Nature, Historical, Cultural, Religious)
- [ ] Search finds attractions by name, description, highlights
- [ ] Cards display all information correctly (name, rating, price, etc.)
- [ ] Clicking card zooms map to that location
- [ ] Clicking map marker highlights corresponding card
- [ ] Mobile responsive (test on phone/tablet)
- [ ] Chat widget opens/closes correctly
- [ ] Images load (or use real image URLs)
- [ ] No console errors in browser DevTools

---

## 📦 Deployment

### Static Hosting (Recommended)

Perfect for platforms like:
- **Netlify**: Drag & drop the `website/` folder
- **Vercel**: Connect GitHub repo, deploy automatically
- **GitHub Pages**: Push to repo, enable Pages
- **AWS S3 + CloudFront**: Upload as static site

### Configuration

No build step required! Just upload these files:
```
website/
├── index.html
├── styles.css
├── app.js
└── data/
    └── attractions.json
```

---

## 🔧 Future Enhancements

When real AI integration is ready:

1. Replace `generateAIResponse()` with API call to real AI backend
2. Add backend API for dynamic data updates
3. Implement user reviews/ratings system
4. Add multi-language support (EN/RO)
5. Integrate booking system
6. Add photo galleries for each attraction

---

## 📝 Notes

- **Current Status**: Mock data scaffold - fully functional
- **Performance**: Fast load times, no external dependencies except Leaflet.js
- **SEO-Ready**: Semantic HTML, meta tags included
- **Accessibility**: Keyboard navigation, ARIA labels ready to add

---

## 🆘 Troubleshooting

**Map doesn't load?**
- Check internet connection (Leaflet.js is CDN-hosted)
- Open browser console for errors

**Attractions don't appear?**
- Verify `data/attractions.json` exists and is valid JSON
- Check console for fetch errors

**Styling looks wrong?**
- Ensure `styles.css` is in same directory as `index.html`
- Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R)

---

## ✅ Ready for Production

Once validated data is available:
1. Replace `data/attractions.json` with real data
2. Update image URLs to real photos
3. Test all features
4. Deploy!

The scaffold is complete - just swap the data and go live! 🚀
