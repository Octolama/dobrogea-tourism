// ============================================
// STATE MANAGEMENT
// ============================================
let attractions = [];
let map = null;
let markers = [];
let currentFilter = 'all';
let currentSearch = '';

// Category emoji mapping
const categoryEmojis = {
    nature: '🌿',
    historical: '🏛️',
    cultural: '🎭',
    religious: '⛪'
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    loadAttractions();
    setupEventListeners();
});

// ============================================
// MAP INITIALIZATION
// ============================================
function initMap() {
    // Center on Dobrogea region
    map = L.map('map').setView([44.8, 28.5], 9);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
}

// ============================================
// DATA LOADING
// ============================================
async function loadAttractions() {
    try {
        const response = await fetch('data/attractions.json');
        attractions = await response.json();
        
        renderAttractions(attractions);
        addMarkersToMap(attractions);
        updateResultsCount(attractions.length);
    } catch (error) {
        console.error('Error loading attractions:', error);
        showError('Failed to load attractions. Please refresh the page.');
    }
}

// ============================================
// RENDERING FUNCTIONS
// ============================================
function renderAttractions(attractionList) {
    const grid = document.getElementById('attractions-grid');
    
    if (attractionList.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <p style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                    No attractions found. Try adjusting your filters or search.
                </p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = attractionList.map(attraction => createAttractionCard(attraction)).join('');
    
    // Add click listeners to cards
    document.querySelectorAll('.attraction-card').forEach((card, index) => {
        card.addEventListener('click', () => {
            highlightMarker(attractionList[index]);
            scrollToTop();
        });
    });
}

function createAttractionCard(attraction) {
    const emoji = categoryEmojis[attraction.category] || '📍';
    const priceText = attraction.pricing.adult === 0 
        ? 'Free Entry' 
        : `${attraction.pricing.adult} ${attraction.pricing.currency}`;
    
    return `
        <article class="attraction-card fade-in" data-id="${attraction.id}">
            <img 
                src="${attraction.images[0]}" 
                alt="${attraction.name}" 
                class="card-image"
                loading="lazy"
            >
            <div class="card-content">
                <div class="card-header">
                    <h3 class="card-title">${attraction.name}</h3>
                    <span class="card-category">${emoji} ${attraction.category}</span>
                </div>
                
                <p class="card-description">${attraction.description}</p>
                
                <div class="card-highlights">
                    ${attraction.highlights.slice(0, 3).map(h => 
                        `<span class="highlight-tag">${h}</span>`
                    ).join('')}
                </div>
                
                <div class="card-footer">
                    <div class="card-rating">
                        <span class="rating-star">⭐</span>
                        <span>${attraction.rating}</span>
                        <span class="rating-count">(${attraction.reviewCount})</span>
                    </div>
                    <div class="card-price">${priceText}</div>
                </div>
            </div>
        </article>
    `;
}

// ============================================
// MAP MARKERS
// ============================================
function addMarkersToMap(attractionList) {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    attractionList.forEach(attraction => {
        const emoji = categoryEmojis[attraction.category] || '📍';
        
        // Create custom icon
        const icon = L.divIcon({
            html: `<div class="custom-marker">${emoji}</div>`,
            className: 'custom-marker-container',
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        // Create marker
        const marker = L.marker(
            [attraction.location.lat, attraction.location.lng],
            { icon }
        ).addTo(map);
        
        // Create popup
        const popupContent = `
            <div style="min-width: 200px;">
                <h4 style="margin: 0 0 8px 0; font-size: 1rem;">${attraction.name}</h4>
                <p style="margin: 0 0 8px 0; font-size: 0.9rem; color: #64748b;">
                    ${attraction.description.substring(0, 100)}...
                </p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
                    <span style="color: #f59e0b;">⭐ ${attraction.rating}</span>
                    <strong style="color: #10b981;">${
                        attraction.pricing.adult === 0 
                            ? 'Free' 
                            : attraction.pricing.adult + ' ' + attraction.pricing.currency
                    }</strong>
                </div>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        
        // Store marker with attraction data
        marker.attractionId = attraction.id;
        markers.push(marker);
        
        // Click event to highlight card
        marker.on('click', () => {
            highlightCard(attraction.id);
        });
    });
    
    // Fit bounds if there are markers
    if (markers.length > 0) {
        const group = L.featureGroup(markers);
        map.fitBounds(group.getBounds().pad(0.1));
    }
}

function highlightMarker(attraction) {
    const marker = markers.find(m => m.attractionId === attraction.id);
    if (marker) {
        map.setView([attraction.location.lat, attraction.location.lng], 13);
        marker.openPopup();
    }
}

function highlightCard(attractionId) {
    const card = document.querySelector(`[data-id="${attractionId}"]`);
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.transform = 'scale(1.02)';
        setTimeout(() => {
            card.style.transform = '';
        }, 500);
    }
}

// ============================================
// FILTERING & SEARCHING
// ============================================
function filterAttractions() {
    let filtered = attractions;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(a => a.category === currentFilter);
    }
    
    // Apply search filter
    if (currentSearch) {
        const search = currentSearch.toLowerCase();
        filtered = filtered.filter(a => 
            a.name.toLowerCase().includes(search) ||
            a.description.toLowerCase().includes(search) ||
            a.category.toLowerCase().includes(search) ||
            a.highlights.some(h => h.toLowerCase().includes(search))
        );
    }
    
    renderAttractions(filtered);
    addMarkersToMap(filtered);
    updateResultsCount(filtered.length);
}

function updateResultsCount(count) {
    const countElement = document.getElementById('results-count');
    countElement.textContent = `${count} attraction${count !== 1 ? 's' : ''} found`;
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Apply filter
            currentFilter = e.target.dataset.category;
            filterAttractions();
        });
    });
    
    // Search input
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        filterAttractions();
    });
    
    // Chat widget
    setupChatWidget();
}

// ============================================
// CHAT WIDGET
// ============================================
function setupChatWidget() {
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatPanel = document.getElementById('chat-panel');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');
    
    // Toggle chat panel
    chatToggle.addEventListener('click', () => {
        chatPanel.classList.add('active');
        chatToggle.style.display = 'none';
        chatInput.focus();
    });
    
    chatClose.addEventListener('click', () => {
        chatPanel.classList.remove('active');
        chatToggle.style.display = 'flex';
    });
    
    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate AI response (placeholder)
        setTimeout(() => {
            const response = generateAIResponse(message);
            addChatMessage(response, 'bot');
        }, 800);
    }
    
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Simple pattern matching for demo
    if (lowerMessage.includes('delta') || lowerMessage.includes('danube')) {
        return "The Danube Delta is absolutely stunning! It's a UNESCO World Heritage site and perfect for bird watching. Would you like me to show you on the map?";
    }
    
    if (lowerMessage.includes('fortress') || lowerMessage.includes('histria') || lowerMessage.includes('enisala')) {
        return "Dobrogea has amazing historical fortresses! Histria dates back to 657 BC, and Enisala offers breathtaking views. Both are must-visits for history lovers!";
    }
    
    if (lowerMessage.includes('monastery') || lowerMessage.includes('church') || lowerMessage.includes('religious')) {
        return "The region has beautiful Orthodox monasteries. Saints Peter and Paul Monastery Saon is particularly peaceful and has stunning frescoes. Entry is free!";
    }
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('expensive')) {
        return "Most attractions in Dobrogea are quite affordable! Prices range from free (monasteries) to around 50 RON. The Danube Delta tours are the most expensive but worth it!";
    }
    
    if (lowerMessage.includes('best') || lowerMessage.includes('recommend')) {
        return "I highly recommend starting with the Danube Delta for nature, then visiting Histria for history. All our attractions are rated 4.4+ stars by visitors!";
    }
    
    // Default response
    return "That's a great question! I'm still learning about Dobrogea. In the meantime, try exploring the map and attraction cards above. Each location has detailed information! 🗺️";
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showError(message) {
    const grid = document.getElementById('attractions-grid');
    grid.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: var(--danger);">
            <p>${message}</p>
        </div>
    `;
}

// ============================================
// CONSOLE INFO
// ============================================
console.log('%c🏛️ Discover Dobrogea', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cWebsite loaded successfully!', 'color: #10b981;');
console.log('Ready to explore Romania\'s hidden treasure 🗺️');
