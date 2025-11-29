console.log("Amour Cookies cargado correctamente ❤️");

// SCROLL REVEAL
function reveal() {
    let elements = document.querySelectorAll(".reveal");

    for (let el of elements) {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
reveal();

// ANIMACIÓN AL HACER SCROLL
const reveals = document.querySelectorAll('.reveal');

function mostrarEnScroll() {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', mostrarEnScroll);
mostrarEnScroll();

// PRECIOS RANDOM PARA GALERIAS
document.querySelectorAll(".precio-random").forEach(el => {
    let randomPrice = Math.floor(Math.random() * (5500 - 2000 + 1)) + 2000;
    el.textContent = "$" + randomPrice;
});
