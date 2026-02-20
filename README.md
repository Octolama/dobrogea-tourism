# Discover Dobrogea - Tourism Website

A modern, Airbnb-inspired tourism website showcasing 30 attractions in Tulcea County, Romania. Features a split-view design with interactive cards and map.

## 🎯 Features

### Design
- **Airbnb-style split view**: Cards grid on left, interactive map on right
- **Responsive design**: Seamless experience on desktop, tablet, and mobile
- **Clean, minimal aesthetic**: Professional typography with Inter font
- **Smooth animations**: Hover effects and transitions throughout

### Functionality
- **Interactive map**: Leaflet.js-powered map with custom markers
- **Real-time search**: Filter attractions by name, description, or highlights
- **Category filters**: Nature, Historical, Cultural, Religious, Museums
- **Bidirectional sync**: Click card → zoom map, click pin → scroll to card
- **Mobile toggle**: Switch between map and list view on mobile devices
- **Rich cards**: Images, ratings, highlights, pricing, schedules

### Data
- **30 validated attractions**: Compiled from `/data/validated/*.json`
- **Comprehensive information**: Images, coordinates, ratings, pricing, schedules
- **Dynamic rendering**: All content loaded from `data/attractions.json`

## 📁 File Structure

```
website/
├── index.html          # Main HTML structure
├── styles.css          # Airbnb-inspired CSS styling
├── app.js              # Interactive JavaScript functionality
├── data/
│   └── attractions.json # Compiled attraction data (30 attractions)
└── README.md           # This file
```

## 🚀 Quick Start

### Option 1: Simple HTTP Server (Python)
```bash
cd website
python3 -m http.server 8080
```
Visit: http://localhost:8080

### Option 2: Node.js HTTP Server
```bash
cd website
npx http-server -p 8080
```
Visit: http://localhost:8080

### Option 3: PHP Built-in Server
```bash
cd website
php -S localhost:8080
```
Visit: http://localhost:8080

## 🎨 Design Specifications

### Layout
- **Desktop**: 50/50 split view (cards | map)
- **Large desktop (>1440px)**: 2-column card grid
- **Medium desktop (1025-1440px)**: 1-column card grid
- **Mobile (<1024px)**: Full-width cards with toggleable map

### Color Palette
- Primary: `#FF385C` (Airbnb red)
- Primary Hover: `#E31C5F`
- Text Primary: `#222222`
- Text Secondary: `#717171`
- Border: `#DDDDDD`
- Background Hover: `#F7F7F7`

### Typography
- Font Family: Inter (Google Fonts)
- Card Title: 16px, bold
- Description: 14px, regular
- Header Logo: 20px, bold

## 🗺️ Map Integration

- **Library**: Leaflet.js v1.9.4
- **Tiles**: OpenStreetMap
- **Center**: Tulcea County (45.1667°N, 28.8000°E)
- **Zoom**: Default 10, detail view 14
- **Markers**: Custom emoji icons based on category
- **Popups**: Image, name, rating, "View details" link

## 🔍 Features in Detail

### Search
- Real-time filtering as you type
- Searches: name, description, highlights
- Case-insensitive matching
- Updates results count automatically

### Filters
- 6 categories: All, Nature, Historical, Cultural, Religious, Museums
- Single-select filter (active category highlighted)
- Synced with map markers (filtered attractions shown)
- Updates map bounds to fit visible attractions

### Card Interactions
- **Click card**: Zoom to attraction on map, open popup
- **Hover card**: Lift effect with shadow
- **Favorite icon**: Click to toggle (console log, ready for localStorage)
- **Highlight state**: Visual indicator when selected

### Map Interactions
- **Click marker**: Scroll to card, highlight card
- **Marker hover**: Scale up effect
- **Popup**: Auto-opens on marker click
- **Bounds**: Auto-adjusts when filters change

## 📱 Mobile Experience

- **Toggle button**: Fixed at bottom, switches between map and list
- **Full-screen map**: Map overlays entire screen when active
- **Sticky header**: Always visible while scrolling
- **Touch-friendly**: Large tap targets, smooth scrolling

## 🛠️ Technical Details

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Dependencies
- Leaflet.js 1.9.4 (CDN)
- Google Fonts: Inter (CDN)
- No build process required

### Performance
- Lazy image loading (native HTML)
- CSS-only animations (hardware-accelerated)
- Efficient DOM updates (single render per filter/search)
- Minimal JavaScript (~14KB)

## 📊 Data Format

Attractions are stored in `data/attractions.json` with this structure:

```json
{
  "id": "attraction-slug",
  "name": "Attraction Name",
  "category": "historical",
  "subcategories": ["greek", "roman"],
  "location": {
    "lat": 45.1667,
    "lng": 28.8000,
    "address": "Full address",
    "region": "Tulcea"
  },
  "description": "Full description...",
  "highlights": ["Highlight 1", "Highlight 2"],
  "rating": 4.5,
  "reviewCount": 176,
  "images": ["image1.jpg", "image2.jpg"],
  "schedule": {
    "monday": "09:00 - 17:00",
    ...
  },
  "pricing": {
    "currency": "RON",
    "adult": 10,
    "student": 5,
    "child": 5
  },
  "contact": {
    "phone": "+40 xxx xxx xxx",
    "email": "info@example.com"
  }
}
```

## 🔧 Customization

### Change Map Center
Edit `initMap()` in `app.js`:
```javascript
map = L.map('map').setView([YOUR_LAT, YOUR_LNG], YOUR_ZOOM);
```

### Add New Categories
1. Add button to filters bar in `index.html`
2. Add icon mapping in `categoryIcons` in `app.js`
3. Update filter logic if needed

### Change Color Scheme
Update CSS variables in `styles.css`:
```css
:root {
    --primary-color: #YOUR_COLOR;
    --primary-hover: #YOUR_COLOR;
    ...
}
```

### Custom Marker Icons
Edit `createMarker()` in `app.js` to use custom images instead of emojis.

## 🐛 Known Issues

None! But if you find any, here's how to debug:
- Check browser console for JavaScript errors
- Verify `data/attractions.json` is valid JSON
- Ensure all images have fallback URLs
- Test responsiveness at 375px, 768px, 1920px

## 📈 Future Enhancements

Potential features to add:
- [ ] Favorite persistence (localStorage)
- [ ] Share buttons (social media)
- [ ] Print-friendly view
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] User reviews/comments
- [ ] Route planning (directions)
- [ ] Marker clustering (for performance)

## 📄 License

This website was created for the Dobrogea Tourism Project. All attraction data is sourced from validated public information.

## 🙏 Credits

- **Design Inspiration**: Airbnb
- **Map Library**: Leaflet.js
- **Tiles**: OpenStreetMap contributors
- **Fonts**: Inter by Rasmus Andersson
- **Icons**: Unicode emoji

---

**Built with ❤️ for Tulcea County Tourism**

For questions or improvements, update the Trello card: https://trello.com/c/9TE5FxBc
