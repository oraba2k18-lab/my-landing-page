const images = [
    "images/image5.jpg",
    "images/image6.jpg",
    "images/debugging.jpg",
    "images/image4.jpg",
    "images/image1234.jpg"
];

let index = 0;

const img = document.getElementById("carousel-image");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

function show(i) {
    index = (i + images.length) % images.length;
    img.src = images[index];
}

next.addEventListener("click", () => show(index + 1));
prev.addEventListener("click", () => show(index - 1));

show(0);

document.querySelectorAll(".skill-photo").forEach(card => {
    const percent = card.dataset.percent;

    const meter = document.createElement("div");
    meter.className = "skill-meter";
    const fill = document.createElement("div");
    fill.className = "skill-fill";
    meter.appendChild(fill);

    const label = document.createElement("span");
    label.className = "skill-percent";
    label.textContent = percent + "%";

    card.append(meter, label);

    card.addEventListener("click", () => {
        const isOpen = card.classList.toggle("open");
        fill.style.width = isOpen ? percent + "%" : "0";
    });
});