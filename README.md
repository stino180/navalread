# Natal Birth Chart Reading App

A modern web application for calculating and interpreting natal birth charts. This app allows users to input their birth information and receive a detailed astrological chart reading.

## Features

- **Birth Chart Calculation**: Calculate planetary positions, houses, and aspects based on birth data
- **Interactive Form**: Easy-to-use form for entering birth date, time, and location
- **Visual Chart Display**: Beautiful visualization of planetary positions and key astrological points
- **Detailed Readings**: Interpretive readings for Sun sign, Moon sign, Ascendant, and major aspects
- **Modern UI**: Responsive design with a beautiful gradient interface

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. Enter your birth information:
   - Name (optional)
   - Birth date
   - Birth time
   - Birth place (optional)
   - Latitude and longitude coordinates

2. Click "Calculate Birth Chart" to generate your chart

3. View your planetary positions, key points, and detailed interpretations

## Note

This app uses simplified astrological calculations for demonstration purposes. For production use, consider integrating a more robust ephemeris library like Swiss Ephemeris for accurate planetary positions.

## Technologies

- React 18
- Vite
- Modern CSS with gradients and animations
- JavaScript date calculations

## License

MIT

