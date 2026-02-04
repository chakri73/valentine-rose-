const rejectBtn = document.getElementById("reject");
const acceptBtn = document.getElementById("accept");

rejectBtn.addEventListener("mouseenter", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);

    rejectBtn.style.position = "absolute";
    rejectBtn.style.left = `${x}px`;
    rejectBtn.style.top = `${y}px`;
});

acceptBtn.addEventListener("click", () => {
    acceptBtn.innerText = "Yay ❤️";
    setTimeout(() => {
        window.location.href = "page2.html";
    }, 500);
});