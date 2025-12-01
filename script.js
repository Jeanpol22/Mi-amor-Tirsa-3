function explosionDeCorazones() {
    for (let i = 0; i < 40; i++) {
        crearCorazon();
    }
}

function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "💜";

    corazon.style.left = Math.random() * window.innerWidth + "px";
    corazon.style.top = Math.random() * window.innerHeight + "px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 2000);
}
