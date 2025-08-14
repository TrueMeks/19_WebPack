const jsLogo = require('./assets/car.png');

// Остальной код остается без изменений
const img = document.createElement('img');
img.src = jsLogo;
img.alt = 'JavaScript Logo';
img.style.maxWidth = '200px';
document.body.appendChild(img);