
const text = "Bonjour, je suis Najd";
let index = 0;
const typingSpeed = 150; // ms par lettre
function type() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(type, typingSpeed);
    }
}
window.onload = type;
const slider = document.querySelector(".portfolio-slider");
let scrollAmount = 0;
let scrollStep = 310; // largeur d'un projet + gap
let maxScroll = slider.scrollWidth - slider.clientWidth;

function autoScroll() {
    scrollAmount += scrollStep;
    if(scrollAmount > maxScroll) scrollAmount = 0;
    slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}
setInterval(autoScroll, 3000); // toutes les 3 secondes
const bubbles = document.querySelectorAll('.bubble');
setInterval(() => {
    bubbles.forEach(bubble => {
        let scale = Math.random() * 1.5 + 0.5;
        bubble.style.transform = `translateY(${Math.random()*100}vh) translateX(${Math.random()*100-50}px) scale(${scale})`;
    });
}, 5000);



