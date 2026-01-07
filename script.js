// Conversion factors to cubic meters
const conversionFactors = {
    inches: 0.000016387064, // 1 cubic inch = 0.000016387064 cubic meters (1 inch = 0.0254 m)
    cm: 0.000001, // 1 cubic cm = 0.000001 cubic meters (1 cm = 0.01 m)
    meters: 1, // 1 cubic meter = 1 cubic meter
    feet: 0.0283168466 // 1 cubic foot = 0.0283168466 cubic meters (1 foot = 0.3048 m)
};

// Get DOM elements
const lengthInput = document.getElementById('length');
const widthInput = document.getElementById('width');
const heightInput = document.getElementById('height');
const unitSelect = document.getElementById('unit');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resultValue = document.getElementById('resultValue');

// Calculate CBM
function calculateCBM() {
    const length = parseFloat(lengthInput.value) || 0;
    const width = parseFloat(widthInput.value) || 0;
    const height = parseFloat(heightInput.value) || 0;
    const unit = unitSelect.value;

    if (length <= 0 || width <= 0 || height <= 0) {
        resultValue.textContent = '0.00';
        return;
    }

    // Calculate volume in the selected unit
    const volume = length * width * height;
    
    // Convert to cubic meters
    const cbm = volume * conversionFactors[unit];
    
    // Display result with 2 decimal places
    resultValue.textContent = cbm.toFixed(2);
}

// Reset calculator
function resetCalculator() {
    lengthInput.value = '';
    widthInput.value = '';
    heightInput.value = '';
    unitSelect.value = 'inches';
    resultValue.textContent = '0.00';
    lengthInput.focus();
}

// Event listeners
calculateBtn.addEventListener('click', calculateCBM);
resetBtn.addEventListener('click', resetCalculator);

// Allow Enter key to calculate
[lengthInput, widthInput, heightInput].forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            calculateCBM();
        }
    });
});

// Auto-calculate on input change (optional - can be removed if you prefer manual calculation only)
// Uncomment the following lines if you want real-time calculation:
/*
lengthInput.addEventListener('input', calculateCBM);
widthInput.addEventListener('input', calculateCBM);
heightInput.addEventListener('input', calculateCBM);
unitSelect.addEventListener('change', calculateCBM);
*/

// Initialize with empty result
resultValue.textContent = '0.00';

