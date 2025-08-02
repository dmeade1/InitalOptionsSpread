# Black-Scholes Options Pricing Heatmap

An interactive web application for visualizing Black-Scholes option prices and Greeks using heatmaps.

## Features

- **Real-time Black-Scholes calculations** for call and put options
- **Interactive heatmap visualization** using Plotly.js
- **Complete Greeks implementation**:
  - Delta (Δ) - Rate of change of option price with respect to underlying price
  - Gamma (Γ) - Rate of change of delta
  - Theta (Θ) - Time decay
  - Vega (ν) - Sensitivity to volatility
  - Rho (ρ) - Sensitivity to interest rate
- **Flexible visualization** - Choose any two parameters for X and Y axes
- **Beautiful, responsive UI** with modern design
- **Real-time parameter updates** showing current option values

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for the development server) or any static file server

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd InitalOptionsSpread
```

2. Start a local server:
```bash
python -m http.server 8000
```
Or use any other static file server like Live Server in VS Code.

3. Open your browser and navigate to:
```
http://localhost:8000
```

## Usage

1. **Set Parameters**: Use the left control panel to set:
   - Spot Price (S)
   - Strike Price (K)
   - Time to Expiry (T)
   - Risk-Free Rate (r)
   - Volatility (σ)
   - Dividend Yield (q)
   - Option Type (Call/Put)

2. **Select Visualization**:
   - Choose which Greek to display in the heatmap
   - Select X and Y axes parameters

3. **Update**: Click "Update Heatmap" to regenerate the visualization

4. **Interact**: 
   - Hover over the heatmap to see exact values
   - Use Plotly controls to zoom and pan
   - Current values are displayed above the heatmap

## Technical Details

### Black-Scholes Implementation

The application implements the standard Black-Scholes formula:

- **Call Option**: C = S₀e^(-qT)N(d₁) - Ke^(-rT)N(d₂)
- **Put Option**: P = Ke^(-rT)N(-d₂) - S₀e^(-qT)N(-d₁)

Where:
- d₁ = [ln(S/K) + (r - q + σ²/2)T] / (σ√T)
- d₂ = d₁ - σ√T
- N(x) = Cumulative standard normal distribution

### Project Structure

```
InitalOptionsSpread/
├── index.html          # Main HTML structure
├── styles.css          # Modern UI styling
├── blackscholes.js     # Black-Scholes calculations and Greeks
├── app.js             # Application logic and heatmap generation
├── package.json       # Project metadata
└── README.md          # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

## Acknowledgments

- Plotly.js for interactive visualization
- Math.js for mathematical operations