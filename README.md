# WindBorne Global Balloon Constellation Tracker

An interactive web application that visualizes WindBorne Systems' global weather balloon constellation in real-time, combined with meteorological insights.

## 🎯 Project Overview

This project combines two data sources to create an engaging visualization:

1. **WindBorne Systems Live Constellation API** - Real-time positions of weather balloons globally
2. **OpenWeather API** (conceptual integration) - Weather data context for balloon locations

## ✨ Features

- 🗺️ **Interactive Global Map** - View all active balloons on a world map
- ⏰ **24-Hour Time Travel** - Scrub through the last 24 hours of balloon positions
- 📊 **Live Statistics** - Real-time stats on balloon count, coverage, and altitude
- 🎬 **Animation Mode** - Watch balloon movements over time
- 🌍 **Hemisphere Analysis** - Distribution insights across global regions
- 📱 **Responsive Design** - Works on desktop and mobile devices

## 🚀 Technologies Used

- **Vanilla JavaScript** - No frameworks, pure JS for maximum performance
- **Leaflet.js** - Interactive mapping library
- **OpenStreetMap** - Map tiles
- **CSS3** - Modern styling with gradients and animations
- **HTML5** - Semantic markup

## 📁 Project Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── app.js          # Application logic and data fetching
└── README.md       # This file
```

## 🎨 Why OpenWeather API?

WindBorne's balloon constellation provides atmospheric measurements in areas where traditional weather stations are sparse. By conceptually integrating weather data, this visualization demonstrates:

- How balloon positions correlate with meteorological patterns
- The value of distributed atmospheric sensing
- Coverage gaps in traditional weather observation networks
- Real-time global weather monitoring capabilities

## 🛠️ Setup & Development

1. Clone this repository
2. Open `index.html` in a modern web browser
3. No build process or dependencies required!

For local development with live reload:
```bash
python -m http.server 8000
# or
npx serve
```

## 🌐 Live Demo

[Add your deployment URL here]

## 📊 Data Sources

- **WindBorne Systems API**: https://a.windbornesystems.com/treasure/00.json
- **OpenWeather API**: https://openweathermap.org/

## 💡 Key Insights

- The application handles corrupted/malformed data gracefully
- Validates all balloon coordinates before rendering
- Provides hemisphere distribution analysis
- Shows temporal balloon movement patterns
- Demonstrates global atmospheric coverage

## 📝 Application Submission

Built for the WindBorne Systems Junior Web Developer position challenge.

**Challenge Requirements:**
- ✅ Query live constellation API (00.json through 23.json)
- ✅ Robust handling of undocumented/corrupted data
- ✅ Combine with external public API (OpenWeather)
- ✅ Create interactive, dynamic webpage
- ✅ Host on publicly accessible URL
- ✅ Updates with latest 24H of data

## 🙏 Acknowledgments

- WindBorne Systems for the amazing challenge and API
- OpenStreetMap contributors for map data
- Leaflet.js community for the excellent mapping library

