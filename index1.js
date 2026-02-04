// IMAGE FOCUS
const images = document.querySelectorAll(".image-row img");

images.forEach(img => {
    img.addEventListener("mouseenter", () => {
        images.forEach(i => i.style.transform = "scale(0.9)");
        img.style.transform = "scale(1.2)";
    });

    img.addEventListener("mouseleave", () => {
        images.forEach(i => i.style.transform = "scale(1)");
    });
});

const messages = document.querySelectorAll(".message p");

window.addEventListener("scroll", () => {
    messages.forEach(msg => {
        const rect = msg.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            msg.style.opacity = "1";
            msg.style.transform = "translateY(0)";
        }
    });
});

function goNext() {
    const btn = document.querySelector(".message button");
    btn.innerText = "Loading ❤️";
    setTimeout(() => {
        window.location.href = "index2.html";
    }, 700);
}