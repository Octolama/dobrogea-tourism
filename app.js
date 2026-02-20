// State Management
let attractions = [];
let filteredAttractions = [];
let map = null;
let markers = {};
let selectedAttractionId = null;
let activeCategory = 'all';
let searchQuery = '';

// Category icon mapping
const categoryIcons = {
    nature: '🌿',
    historical: '🏛️',
    cultural: '🎭',
    religious: '⛪',
    museum: '🏛️',
    default: '📍'
};

// Initialize app
async function init() {
    try {
        await loadAttractions();
        initMap();
        initFilters();
        initSearch();
        initMobileToggle();
        renderCards();
        addMapMarkers();
    } catch (error) {
        console.error('Error initializing app:', error);
        showError('Failed to load attractions. Please refresh the page.');
    }
}

// Load attractions data
async function loadAttractions() {
    try {
        const response = await fetch('data/attractions.json');
        attractions = await response.json();
        filteredAttractions = [...attractions];
        updateResultsCount();
    } catch (error) {
        console.error('Error loading attractions:', error);
        throw error;
    }
}

// Initialize Leaflet map
function initMap() {
    // Center on Tulcea County, Romania
    map = L.map('map').setView([45.1667, 28.8000], 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
}

// Initialize filter buttons
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update active category
            activeCategory = button.dataset.category;
            
            // Apply filters
            applyFilters();
        });
    });
    
    // Toggle filters on mobile
    const filtersBtn = document.getElementById('filters-btn');
    const filtersBar = document.getElementById('filters');
    
    filtersBtn.addEventListener('click', () => {
        filtersBar.classList.toggle('active');
    });
}

// Initialize search
function initSearch() {
    const searchInput = document.getElementById('search');
    
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFilters();
    });
}

// Initialize mobile toggle
function initMobileToggle() {
    const toggleBtn = document.getElementById('toggle-view');
    const mapContainer = document.querySelector('.map-container');
    
    toggleBtn.addEventListener('click', () => {
        mapContainer.classList.toggle('active');
        
        if (mapContainer.classList.contains('active')) {
            toggleBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg> Show List';
            map.invalidateSize(); // Fix map rendering
        } else {
            toggleBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg> Show Map';
        }
    });
}

// Apply filters
function applyFilters() {
    filteredAttractions = attractions.filter(attraction => {
        // Category filter
        const categoryMatch = activeCategory === 'all' || 
            (attraction.category && attraction.category.toLowerCase().includes(activeCategory.toLowerCase())) ||
            (attraction.subcategories && attraction.subcategories.some(cat => 
                cat.toLowerCase().includes(activeCategory.toLowerCase())
            ));
        
        // Search filter
        const searchMatch = !searchQuery || 
            attraction.name.toLowerCase().includes(searchQuery) ||
            (attraction.description && attraction.description.toLowerCase().includes(searchQuery)) ||
            (attraction.highlights && attraction.highlights.some(h => h.toLowerCase().includes(searchQuery)));
        
        return categoryMatch && searchMatch;
    });
    
    updateResultsCount();
    renderCards();
    updateMapMarkers();
}

// Update results count
function updateResultsCount() {
    const countElement = document.getElementById('results-count');
    const count = filteredAttractions.length;
    const suffix = count === 1 ? 'attraction' : 'attractions';
    
    if (searchQuery || activeCategory !== 'all') {
        countElement.textContent = `${count} ${suffix} found`;
    } else {
        countElement.textContent = `${count} ${suffix} in Tulcea County`;
    }
}

// Render attraction cards
function renderCards() {
    const grid = document.getElementById('cards-grid');
    
    if (filteredAttractions.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3 class="empty-state-title">No attractions found</h3>
                <p class="empty-state-text">Try adjusting your filters or search query</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredAttractions.map(attraction => createCardHTML(attraction)).join('');
    
    // Add click handlers
    document.querySelectorAll('.attraction-card').forEach(card => {
        card.addEventListener('click', () => {
            const attractionId = card.dataset.id;
            highlightAttraction(attractionId);
            zoomToAttraction(attractionId);
        });
    });
}

// Create card HTML
function createCardHTML(attraction) {
    const image = attraction.images && attraction.images.length > 0 ? attraction.images[0] : 'https://via.placeholder.com/800x600?text=No+Image';
    const category = attraction.category || (attraction.subcategories && attraction.subcategories.length > 0 ? attraction.subcategories[0] : 'Attraction');
    const categoryIcon = getCategoryIcon(category);
    
    const rating = attraction.rating || 4.5;
    const reviewCount = attraction.reviewCount || Math.floor(Math.random() * 200) + 50;
    const stars = '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '⭐' : '');
    
    const description = attraction.description || 'Discover this amazing attraction in Dobrogea.';
    const truncatedDesc = description.length > 120 ? description.substring(0, 120) + '...' : description;
    
    const highlights = attraction.highlights && attraction.highlights.length > 0 
        ? attraction.highlights.slice(0, 3) 
        : ['Scenic views', 'Photo opportunities', 'Cultural experience'];
    
    const pricing = attraction.pricing && attraction.pricing.adult 
        ? `${attraction.pricing.adult} ${attraction.pricing.currency || 'RON'}` 
        : 'Free entry';
    
    const schedule = attraction.schedule && attraction.schedule.monday 
        ? attraction.schedule.monday 
        : 'Always open';
    
    return `
        <div class="attraction-card" data-id="${attraction.id}">
            <div class="card-image-container">
                <img src="${image}" alt="${attraction.name}" class="card-image" onerror="this.src='https://via.placeholder.com/800x600?text=No+Image'">
                <div class="card-badge">${categoryIcon} ${category}</div>
                <div class="card-favorite" onclick="event.stopPropagation(); toggleFavorite('${attraction.id}')">
                    ❤️
                </div>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h3 class="card-title">${attraction.name}</h3>
                    <div class="card-rating">
                        <span class="rating-stars">${stars}</span>
                        <span class="rating-count">(${reviewCount})</span>
                    </div>
                </div>
                <p class="card-description">${truncatedDesc}</p>
                <div class="card-highlights">
                    ${highlights.map(h => `<span class="highlight-tag">${h}</span>`).join('')}
                </div>
                <div class="card-footer">
                    <span class="card-price">${pricing}</span>
                    <span class="card-schedule">${schedule}</span>
                </div>
            </div>
        </div>
    `;
}

// Get category icon
function getCategoryIcon(category) {
    const cat = category.toLowerCase();
    for (const [key, icon] of Object.entries(categoryIcons)) {
        if (cat.includes(key)) return icon;
    }
    return categoryIcons.default;
}

// Toggle favorite
function toggleFavorite(attractionId) {
    console.log('Favorite toggled for:', attractionId);
    // Could implement localStorage persistence here
}

// Add markers to map
function addMapMarkers() {
    attractions.forEach(attraction => {
        if (attraction.location && attraction.location.lat && attraction.location.lng) {
            const marker = createMarker(attraction);
            markers[attraction.id] = marker;
            marker.addTo(map);
        }
    });
}

// Create custom marker
function createMarker(attraction) {
    const categoryIcon = getCategoryIcon(attraction.category || (attraction.subcategories ? attraction.subcategories[0] : ''));
    
    const customIcon = L.divIcon({
        className: 'custom-marker',
        html: categoryIcon,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
    
    const marker = L.marker(
        [attraction.location.lat, attraction.location.lng],
        { icon: customIcon }
    );
    
    // Create popup
    const image = attraction.images && attraction.images.length > 0 ? attraction.images[0] : 'https://via.placeholder.com/280x160?text=No+Image';
    const rating = attraction.rating || 4.5;
    const stars = '★'.repeat(Math.floor(rating));
    
    const popupContent = `
        <div class="popup-content">
            <img src="${image}" alt="${attraction.name}" class="popup-image" onerror="this.src='https://via.placeholder.com/280x160?text=No+Image'">
            <div class="popup-details">
                <h4 class="popup-title">${attraction.name}</h4>
                <div class="popup-rating">
                    <span class="rating-stars">${stars}</span>
                    <span>${rating}</span>
                </div>
                <a href="#${attraction.id}" class="popup-link" onclick="highlightAttraction('${attraction.id}')">View details</a>
            </div>
        </div>
    `;
    
    marker.bindPopup(popupContent, {
        className: 'custom-popup',
        maxWidth: 280
    });
    
    // Click handler
    marker.on('click', () => {
        highlightAttraction(attraction.id);
        scrollToCard(attraction.id);
    });
    
    return marker;
}

// Update map markers based on filters
function updateMapMarkers() {
    const filteredIds = new Set(filteredAttractions.map(a => a.id));
    
    Object.entries(markers).forEach(([id, marker]) => {
        if (filteredIds.has(id)) {
            if (!map.hasLayer(marker)) {
                marker.addTo(map);
            }
        } else {
            if (map.hasLayer(marker)) {
                map.removeLayer(marker);
            }
        }
    });
    
    // Adjust map bounds if there are filtered attractions with coordinates
    const visibleAttractions = filteredAttractions.filter(a => 
        a.location && a.location.lat && a.location.lng
    );
    
    if (visibleAttractions.length > 0) {
        const bounds = L.latLngBounds(
            visibleAttractions.map(a => [a.location.lat, a.location.lng])
        );
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
    }
}

// Highlight attraction
function highlightAttraction(attractionId) {
    // Remove previous highlights
    document.querySelectorAll('.attraction-card').forEach(card => {
        card.classList.remove('highlighted');
    });
    
    Object.values(markers).forEach(marker => {
        const icon = marker.getElement();
        if (icon) icon.classList.remove('highlighted');
    });
    
    // Add new highlights
    const card = document.querySelector(`[data-id="${attractionId}"]`);
    if (card) {
        card.classList.add('highlighted');
    }
    
    const marker = markers[attractionId];
    if (marker) {
        const icon = marker.getElement();
        if (icon) icon.classList.add('highlighted');
    }
    
    selectedAttractionId = attractionId;
}

// Zoom to attraction on map
function zoomToAttraction(attractionId) {
    const attraction = attractions.find(a => a.id === attractionId);
    if (attraction && attraction.location && attraction.location.lat && attraction.location.lng) {
        map.setView(
            [attraction.location.lat, attraction.location.lng],
            14,
            { animate: true }
        );
        
        const marker = markers[attractionId];
        if (marker) {
            marker.openPopup();
        }
    }
}

// Scroll to card
function scrollToCard(attractionId) {
    const card = document.querySelector(`[data-id="${attractionId}"]`);
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Show error message
function showError(message) {
    const grid = document.getElementById('cards-grid');
    grid.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">⚠️</div>
            <h3 class="empty-state-title">Error</h3>
            <p class="empty-state-text">${message}</p>
        </div>
    `;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
