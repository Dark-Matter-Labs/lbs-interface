# LBS Interface

Welcome to the LBS Interface repository! This web application is designed to showcase location-based risks and scoring through the innovative TreesAI project in Stuttgart, Germany. Utilizing cutting-edge technologies like React, Vite, Mapbox GL, and Tailwind CSS, this app provides a dynamic and user-friendly experience for visualizing tree health and risk data.

## Features

- **Interactive Map Visualization**: Powered by Mapbox GL, the app offers detailed and interactive maps that allow users to visualize different risk levels and scores associated with trees in Stuttgart.
- **Responsive Design**: Built with Tailwind CSS, the interface is fully responsive and optimized for various devices and screen sizes.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 22 or later
- Yarn 1.x
- A Mapbox access token

### Installation

1. **Clone the repository:**
```bash
      git clone https://github.com/Dark-Matter-Labs/lbs-interface.git
      cd lbs-interface
```

2. **Install dependencies:**
```bash
      yarn
```

3. **Add your Mapbox token** to a `.env` file:
```bash
      VITE_MAPBOX_TOKEN=pk.your-token
```

4. **Run the development server:**
 ```bash
      yarn dev
```

This will start the Vite development server and open the app in your default web browser.

### Checks

```bash
      yarn lint
      yarn test
      yarn build
```

## Project Structure

- `src/config`: hazard panels, map layers, colour scales and filter thresholds
- `src/components`: UI components; `Map.jsx` owns the Mapbox instance
- `src/context`: demographic filter state
- `src/lib`: pure helpers, covered by `tests`
- `public/data`: GeoJSON sources. The build rounds their coordinates to six decimals. Overlays are downloaded when first switched on.
