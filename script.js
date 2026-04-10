const tooltipPanel = document.getElementById('tooltipPanel');
const tooltipText = document.getElementById('tooltipText');
let typingTimer = null;

function updateTooltipPosition(event) {
    const x = event.pageX + 14;
    const y = event.pageY - 20;
    tooltipPanel.style.left = `${x}px`;
    tooltipPanel.style.top = `${y}px`;
}

function typeDescription(text) {
    tooltipText.textContent = '';
    let index = 0;

    function typeNext() {
        if (index < text.length) {
            tooltipText.textContent += text[index++];
            typingTimer = window.setTimeout(typeNext, 32);
        }
    }

    typeNext();
}

function showTooltip(event, description) {
    window.clearTimeout(typingTimer);
    tooltipText.textContent = '';
    updateTooltipPosition(event);
    tooltipPanel.classList.add('visible');
    typeDescription(description);
}

function hideTooltip() {
    window.clearTimeout(typingTimer);
    tooltipPanel.classList.remove('visible');
    tooltipText.textContent = '';
}

document.querySelectorAll('.outline-button').forEach(button => {
    button.addEventListener('mouseenter', event => showTooltip(event, button.dataset.description));
    button.addEventListener('mousemove', updateTooltipPosition);
    button.addEventListener('mouseleave', hideTooltip);
});

const topBar = document.querySelector('.top-bar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 20) {
        topBar.classList.add('hidden');
    } else {
        topBar.classList.remove('hidden');
    }
    lastScrollY = currentScrollY;
});

// Add click handler for button 1
const panelTextElement = document.createElement('p');
panelTextElement.style.color = 'var(--text)';
panelTextElement.style.fontSize = '1.2rem';
panelTextElement.style.lineHeight = '1.6';
panelTextElement.style.margin = '0';
panelTextElement.style.padding = '20px';

function typePanelText(text) {
    panelTextElement.textContent = '';
    const panel = document.querySelector('.transparent-panel');
    panel.innerHTML = '';
    panel.appendChild(panelTextElement);
    let index = 0;

    function typeNext() {
        if (index < text.length) {
            panelTextElement.textContent += text[index++];
            typingTimer = window.setTimeout(typeNext, 32);
        }
    }

    typeNext();
}

document.querySelector('.outline-button[data-description="Button 1"]').addEventListener('click', () => {
    const text = 'This is the text that appears when Button 1 is pressed. You can customize this content as needed.';
    typePanelText(text);
});