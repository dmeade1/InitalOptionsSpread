let currentParams = {
    S: 100,
    K: 100,
    T: 1,
    r: 0.05,
    sigma: 0.2,
    q: 0,
    isCall: true
};

const axisRanges = {
    spot: { min: 50, max: 150, steps: 50, label: 'Spot Price ($)' },
    strike: { min: 50, max: 150, steps: 50, label: 'Strike Price ($)' },
    time: { min: 0.1, max: 2, steps: 50, label: 'Time to Expiry (years)' },
    volatility: { min: 0.1, max: 0.5, steps: 50, label: 'Volatility' },
    rate: { min: 0.01, max: 0.1, steps: 50, label: 'Risk-Free Rate' }
};

function getInputValues() {
    currentParams.S = parseFloat(document.getElementById('spotPrice').value);
    currentParams.K = parseFloat(document.getElementById('strikePrice').value);
    currentParams.T = parseFloat(document.getElementById('timeToExpiry').value);
    currentParams.r = parseFloat(document.getElementById('riskFreeRate').value);
    currentParams.sigma = parseFloat(document.getElementById('volatility').value);
    currentParams.q = parseFloat(document.getElementById('dividendYield').value);
    currentParams.isCall = document.querySelector('input[name="optionType"]:checked').value === 'call';
}

function updateCurrentValues() {
    getInputValues();
    const greeks = BlackScholes.calculateGreeks(
        currentParams.S,
        currentParams.K,
        currentParams.T,
        currentParams.r,
        currentParams.sigma,
        currentParams.q,
        currentParams.isCall
    );

    document.getElementById('currentPrice').textContent = greeks.price.toFixed(4);
    document.getElementById('currentDelta').textContent = greeks.delta.toFixed(4);
    document.getElementById('currentGamma').textContent = greeks.gamma.toFixed(4);
    document.getElementById('currentTheta').textContent = greeks.theta.toFixed(4);
    document.getElementById('currentVega').textContent = greeks.vega.toFixed(4);
    document.getElementById('currentRho').textContent = greeks.rho.toFixed(4);
}

function generateAxisValues(axisType) {
    const range = axisRanges[axisType];
    const values = [];
    const step = (range.max - range.min) / (range.steps - 1);
    
    for (let i = 0; i < range.steps; i++) {
        values.push(range.min + i * step);
    }
    
    return values;
}

function calculateHeatmapData(xAxis, yAxis, greekType) {
    const xValues = generateAxisValues(xAxis);
    const yValues = generateAxisValues(yAxis);
    const zValues = [];

    getInputValues();
    const baseParams = { ...currentParams };

    for (let j = 0; j < yValues.length; j++) {
        const row = [];
        for (let i = 0; i < xValues.length; i++) {
            const params = { ...baseParams };
            
            switch (xAxis) {
                case 'spot': params.S = xValues[i]; break;
                case 'strike': params.K = xValues[i]; break;
                case 'time': params.T = xValues[i]; break;
                case 'volatility': params.sigma = xValues[i]; break;
                case 'rate': params.r = xValues[i]; break;
            }
            
            switch (yAxis) {
                case 'spot': params.S = yValues[j]; break;
                case 'strike': params.K = yValues[j]; break;
                case 'time': params.T = yValues[j]; break;
                case 'volatility': params.sigma = yValues[j]; break;
                case 'rate': params.r = yValues[j]; break;
            }

            const greeks = BlackScholes.calculateGreeks(
                params.S, params.K, params.T, params.r, params.sigma, params.q, params.isCall
            );

            row.push(greeks[greekType]);
        }
        zValues.push(row);
    }

    return { x: xValues, y: yValues, z: zValues };
}

function updateHeatmap() {
    const xAxis = document.getElementById('xAxis').value;
    const yAxis = document.getElementById('yAxis').value;
    const greekType = document.getElementById('greekType').value;

    if (xAxis === yAxis) {
        alert('Please select different variables for X and Y axes');
        return;
    }

    updateCurrentValues();

    const data = calculateHeatmapData(xAxis, yAxis, greekType);

    const greekLabels = {
        price: 'Option Price',
        delta: 'Delta (Δ)',
        gamma: 'Gamma (Γ)',
        theta: 'Theta (Θ)',
        vega: 'Vega (ν)',
        rho: 'Rho (ρ)'
    };

    const trace = {
        x: data.x,
        y: data.y,
        z: data.z,
        type: 'heatmap',
        colorscale: 'Viridis',
        hovertemplate: 
            axisRanges[xAxis].label + ': %{x}<br>' +
            axisRanges[yAxis].label + ': %{y}<br>' +
            greekLabels[greekType] + ': %{z:.4f}<br>' +
            '<extra></extra>',
        colorbar: {
            title: greekLabels[greekType],
            titleside: 'right'
        }
    };

    const layout = {
        title: {
            text: `${greekLabels[greekType]} Heatmap`,
            font: { size: 24 }
        },
        xaxis: {
            title: axisRanges[xAxis].label,
            titlefont: { size: 16 }
        },
        yaxis: {
            title: axisRanges[yAxis].label,
            titlefont: { size: 16 }
        },
        margin: { t: 80, r: 100, b: 80, l: 100 },
        paper_bgcolor: '#f8f9fa',
        plot_bgcolor: '#ffffff'
    };

    const config = {
        responsive: true,
        displayModeBar: true,
        displaylogo: false,
        modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d']
    };

    Plotly.newPlot('heatmap', [trace], layout, config);
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('change', updateCurrentValues);
    });

    updateCurrentValues();
    updateHeatmap();
});