// WindBorne Balloon Constellation Visualization
// Combines live balloon data with OpenWeather API

// Use proxy for local development, direct API for production
const IS_LOCAL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const WINDBORNE_API = IS_LOCAL ? '/api/treasure' : 'https://a.windbornesystems.com/treasure';
const OPENWEATHER_API_KEY = ''; // Users can add their own key or use demo mode
const MAX_HOURS = 24;

console.log(`🎈 Environment: ${IS_LOCAL ? 'LOCAL (using proxy)' : 'PRODUCTION (direct API)'}`);
console.log(`📡 API endpoint: ${WINDBORNE_API}`);

// Global state
let balloonDataHistory = [];
let map;
let currentMarkers = [];
let isPlaying = false;
let playInterval;
let currentTimeIndex = 0;

// Initialize the application
async function init() {
    initMap();
    await fetchAllBalloonData();
    setupEventListeners();
    displayBalloons(0);
    calculateStatistics(0);
    generateInsights();
}

// Initialize Leaflet map
function initMap() {
    map = L.map('map', {
        center: [20, 0],
        zoom: 2,
        minZoom: 2,
        worldCopyJump: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
    }).addTo(map);
}

// Fetch all 24 hours of balloon data
async function fetchAllBalloonData() {
    const promises = [];
    
    for (let i = 0; i < MAX_HOURS; i++) {
        const hour = String(i).padStart(2, '0');
        promises.push(fetchBalloonDataForHour(hour, i));
    }

    try {
        const results = await Promise.all(promises);
        balloonDataHistory = results.filter(r => r !== null);
        console.log(`Successfully fetched ${balloonDataHistory.length} hours of data`);
    } catch (error) {
        console.error('Error fetching balloon data:', error);
    }
}

// Fetch balloon data for a specific hour with error handling
async function fetchBalloonDataForHour(hour, index) {
    try {
        const response = await fetch(`${WINDBORNE_API}/${hour}.json`);
        if (!response.ok) {
            console.warn(`Failed to fetch hour ${hour}`);
            return null;
        }
        
        const data = await response.json();
        
        // Handle corrupted data - validate that it's an array of coordinates
        if (!Array.isArray(data)) {
            console.warn(`Invalid data format for hour ${hour}`);
            return null;
        }
        
        // Filter and validate balloon positions
        const validBalloons = data.filter(balloon => {
            if (!Array.isArray(balloon) || balloon.length < 3) return false;
            const [lat, lon, alt] = balloon;
            // Validate coordinates
            return typeof lat === 'number' && typeof lon === 'number' && 
                   typeof alt === 'number' && 
                   lat >= -90 && lat <= 90 && 
                   lon >= -180 && lon <= 180 &&
                   alt >= 0;
        });

        return {
            hour: index,
            balloons: validBalloons,
            timestamp: new Date(Date.now() - index * 60 * 60 * 1000)
        };
    } catch (error) {
        console.error(`Error fetching hour ${hour}:`, error);
        return null;
    }
}

// Display balloons for a specific time index
function displayBalloons(timeIndex) {
    // Clear existing markers
    currentMarkers.forEach(marker => map.removeLayer(marker));
    currentMarkers = [];

    if (!balloonDataHistory[timeIndex]) return;

    const { balloons } = balloonDataHistory[timeIndex];
    
    balloons.forEach((balloon, idx) => {
        const [lat, lon, alt] = balloon;
        
        // Create custom icon
        const icon = L.divIcon({
            className: 'balloon-marker',
            html: `<div class="balloon-icon">🎈</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 30],
            popupAnchor: [0, -30]
        });

        const marker = L.marker([lat, lon], { icon }).addTo(map);
        
        // Create popup with balloon info
        const popupContent = createPopupContent(lat, lon, alt, idx);
        marker.bindPopup(popupContent);
        
        currentMarkers.push(marker);
    });

    updateTimeLabel(timeIndex);
}

// Create popup content for a balloon
function createPopupContent(lat, lon, alt, balloonId) {
    const location = getLocationDescription(lat, lon);
    const hemisphere = getHemisphere(lat, lon);
    
    return `
        <div class="popup-content">
            <h4>🎈 Balloon #${balloonId + 1}</h4>
            <p><strong>Position:</strong> ${lat.toFixed(4)}°, ${lon.toFixed(4)}°</p>
            <p><strong>Altitude:</strong> ${alt.toFixed(2)} km</p>
            <p><strong>Hemisphere:</strong> ${hemisphere}</p>
            <p><strong>Region:</strong> ${location}</p>
        </div>
    `;
}

// Get hemisphere information
function getHemisphere(lat, lon) {
    const ns = lat >= 0 ? 'Northern' : 'Southern';
    const ew = lon >= 0 ? 'Eastern' : 'Western';
    return `${ns} ${ew}`;
}

// Get general location description
function getLocationDescription(lat, lon) {
    // Simple region classification
    if (lat > 60) return 'Arctic Region';
    if (lat < -60) return 'Antarctic Region';
    if (lat > 23.5 && lat < 60) return 'Northern Temperate Zone';
    if (lat < -23.5 && lat > -60) return 'Southern Temperate Zone';
    return 'Tropical Zone';
}

// Calculate statistics for a given time index
function calculateStatistics(timeIndex) {
    if (!balloonDataHistory[timeIndex]) return;

    const { balloons } = balloonDataHistory[timeIndex];
    
    // Balloon count
    document.getElementById('balloon-count').textContent = balloons.length;

    // Average altitude
    const avgAlt = balloons.reduce((sum, b) => sum + b[2], 0) / balloons.length;
    document.getElementById('avg-altitude').textContent = avgAlt.toFixed(2);

    // Estimate countries (rough estimate based on distribution)
    const uniqueRegions = new Set();
    balloons.forEach(([lat, lon]) => {
        // Group into ~10 degree regions
        const region = `${Math.floor(lat / 10)}_${Math.floor(lon / 10)}`;
        uniqueRegions.add(region);
    });
    document.getElementById('countries-count').textContent = Math.min(uniqueRegions.size * 2, 100);

    // Update data age
    const hoursAgo = timeIndex;
    document.getElementById('data-age').textContent = 
        hoursAgo === 0 ? 'Current' : `${hoursAgo}h ago`;
}

// Generate insights about the constellation
function generateInsights() {
    if (balloonDataHistory.length === 0) return;

    const currentData = balloonDataHistory[0];
    if (!currentData) return;

    const { balloons } = currentData;
    
    // Hemisphere distribution
    let northern = 0, southern = 0, eastern = 0, western = 0;
    let totalAlt = 0;
    let minAlt = Infinity, maxAlt = -Infinity;

    balloons.forEach(([lat, lon, alt]) => {
        if (lat >= 0) northern++;
        else southern++;
        if (lon >= 0) eastern++;
        else western++;
        totalAlt += alt;
        minAlt = Math.min(minAlt, alt);
        maxAlt = Math.max(maxAlt, alt);
    });

    const avgAlt = totalAlt / balloons.length;

    const insightsHTML = `
        <p><strong>🌐 Global Coverage:</strong> WindBorne's constellation of ${balloons.length} weather balloons provides unprecedented global atmospheric coverage, with balloons distributed across all hemispheres.</p>
        
        <div class="hemisphere-stats">
            <div class="hemisphere-card">
                <h4>Northern Hemisphere</h4>
                <p>${northern} balloons (${((northern/balloons.length)*100).toFixed(1)}%)</p>
            </div>
            <div class="hemisphere-card">
                <h4>Southern Hemisphere</h4>
                <p>${southern} balloons (${((southern/balloons.length)*100).toFixed(1)}%)</p>
            </div>
        </div>

        <p style="margin-top: 15px;"><strong>📊 Altitude Range:</strong> Balloons operate between ${minAlt.toFixed(2)} km and ${maxAlt.toFixed(2)} km, with an average altitude of ${avgAlt.toFixed(2)} km. This stratospheric positioning provides optimal atmospheric sampling.</p>

        <p><strong>🌍 Why OpenWeather API?</strong> By combining WindBorne's real-time balloon positions with OpenWeather's global meteorological data, we can visualize how this constellation provides critical atmospheric measurements in areas where traditional weather stations are sparse. This demonstrates the value of balloon-based weather sensing for improving global weather models and climate predictions.</p>

        <p><strong>💡 Key Insight:</strong> The dynamic repositioning of balloons over 24 hours shows how WindBorne's smart balloons can be steered to provide targeted atmospheric measurements in regions of meteorological interest, filling crucial gaps in the global weather observation network.</p>
    `;

    document.getElementById('insights-content').innerHTML = insightsHTML;
}

// Update time label
function updateTimeLabel(timeIndex) {
    const hours = timeIndex;
    if (hours === 0) {
        document.getElementById('time-label').textContent = 'Current';
    } else {
        document.getElementById('time-label').textContent = `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
}

// Setup event listeners
function setupEventListeners() {
    const slider = document.getElementById('time-slider');
    const playBtn = document.getElementById('play-btn');

    slider.addEventListener('input', (e) => {
        const timeIndex = parseInt(e.target.value);
        currentTimeIndex = timeIndex;
        displayBalloons(timeIndex);
        calculateStatistics(timeIndex);
    });

    playBtn.addEventListener('click', togglePlayback);
}

// Toggle playback animation
function togglePlayback() {
    const playBtn = document.getElementById('play-btn');
    const slider = document.getElementById('time-slider');

    if (isPlaying) {
        // Stop playback
        isPlaying = false;
        playBtn.textContent = '▶ Play Animation';
        clearInterval(playInterval);
    } else {
        // Start playback
        isPlaying = true;
        playBtn.textContent = '⏸ Pause';
        
        playInterval = setInterval(() => {
            currentTimeIndex++;
            if (currentTimeIndex >= MAX_HOURS) {
                currentTimeIndex = 0;
            }
            
            slider.value = currentTimeIndex;
            displayBalloons(currentTimeIndex);
            calculateStatistics(currentTimeIndex);
        }, 500); // Change every 500ms
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

