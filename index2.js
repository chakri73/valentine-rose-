function openGift() {
    const gift = document.querySelector(".gift");
    const surprise = document.getElementById("surprise");

    gift.innerText = "🎉";
    gift.style.transform = "scale(1.3)";

    setTimeout(() => {
        surprise.classList.remove("hidden");
        surprise.style.opacity = "0";
        setTimeout(() => {
            surprise.style.opacity = "1";
        }, 100);
    }, 600);
}