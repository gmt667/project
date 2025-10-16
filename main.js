import './style.css'

const codeDisplay = document.getElementById('code-display');
const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function generateCodes() {
  codeDisplay.innerHTML = '';
  for (let i = 0; i < 200; i++) {
    const code = document.createElement('div');
    code.className = 'code';
    code.textContent = chars.charAt(Math.floor(Math.random() * chars.length));
    code.style.left = Math.random() * 100 + '%';
    code.style.top = Math.random() * 100 + '%';
    code.style.animationDelay = Math.random() * 5 + 's';
    codeDisplay.appendChild(code);
  }
}

generateCodes();

setInterval(generateCodes, 100);

setTimeout(() => {
  codeDisplay.style.opacity = '0';

  setTimeout(() => {
    document.getElementById('rose-container').style.opacity = '1';

    setTimeout(() => {
      document.getElementById('rose-container').style.opacity = '0';

      setTimeout(() => {
        document.getElementById('mother-image').style.opacity = '1';

        setTimeout(() => {
          document.getElementById('message').style.opacity = '1';
        }, 1000);
      }, 500);
    }, 3000);
  }, 1000);
}, 3000);
