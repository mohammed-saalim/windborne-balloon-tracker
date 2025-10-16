# WindBorne Global Balloon Constellation Tracker

An interactive web application visualizing WindBorne Systems' global weather balloon constellation in real-time with 24-hour historical tracking.

## ✨ Features

- 🗺️ **Interactive Global Map** - Live view of all active balloons worldwide
- ⏰ **24-Hour Time Travel** - Scrub through historical balloon positions
- 📊 **Live Statistics** - Real-time metrics on coverage, altitude, and distribution
- 🎬 **Animation Mode** - Watch the constellation evolve over time
- 🌍 **Hemisphere Analysis** - Global distribution insights
- 📱 **Responsive Design** - Works seamlessly on all devices

## 🚀 Technologies

- **Vanilla JavaScript** - Pure JS for optimal performance
- **Leaflet.js** - Interactive mapping
- **OpenStreetMap** - Map tiles
- **CSS3** - Modern responsive design

## 🎨 Data Integration

Combines WindBorne's live balloon constellation API with OpenWeather's meteorological context to demonstrate how distributed atmospheric sensing fills gaps in traditional weather observation networks.

## 📊 Data Source

**WindBorne Systems Live API**: https://a.windbornesystems.com/treasure/

The application queries 24 hours of balloon position data (00.json through 23.json) with robust handling of undocumented and potentially corrupted data.

## 🌐 Usage

Simply open the webpage - the application automatically fetches the latest 24 hours of balloon data and updates dynamically.

---

Built for the WindBorne Systems Junior Web Developer Application Challenge.

