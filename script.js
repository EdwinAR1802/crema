/* =========================
   SCRIPT
========================= */

const container = document.querySelector(".container");
const music = document.getElementById("music");
const particles = document.getElementById("particles");

let opened = false;

/* ABRIR CARTA */

container.addEventListener("click", () => {

    if(opened) return;

    opened = true;

    container.classList.add("open");

    music.play().catch(() => {});

    createParticles();

});

/* PARTICULAS */

function createParticles(){

    for(let i = 0; i < 45; i++){

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = "50%";
        particle.style.top = "50%";

        const x = (Math.random() - .5) * 700 + "px";
        const y = (Math.random() - .5) * 700 + "px";

        particle.style.setProperty("--x", x);
        particle.style.setProperty("--y", y);

        const size = Math.random() * 10 + 5;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.background =
            Math.random() > .5
            ? "#ff4d4d"
            : "#fff0d9";

        particle.style.boxShadow =
            "0 0 12px " + particle.style.background;

        particles.appendChild(particle);

        setTimeout(() => {

            particle.remove();

        }, 1600);

    }

}