const input = document.querySelector('input');
const button = document.querySelector('button');
const taxget = document.querySelector('h2');

button.addEventListener('click', () => {
    taxcalci();
});

function taxcalci() {
    const value = parseInt(input.value);
    let tax = 0;
    if (value < 1000000) {
        tax = 0;
    } else if (value >= 1000000 && value < 2000000) {
        tax = value * 0.10;
    } else if (value >= 2000000 && value < 3000000) {
        tax = value * 0.20;
    } else if (value >= 3000000 && value < 5000000) {
        tax = value * 0.30;
    } else {
        tax = value * 0.40;
    }
    taxget.textContent = `Tax is = ${tax}`;
}



