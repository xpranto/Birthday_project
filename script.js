const btn = document.getElementById("celebrateBtn");

btn.addEventListener("click", () => {
    alert("🎉 Happy Birthday Pranto! 🎂🎁");

    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-20px";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.borderRadius = "50%";

        const colors = [
            "#ff0000",
            "#00ff00",
            "#0000ff",
            "#ffff00",
            "#ff00ff",
            "#00ffff",
            "#ffffff"
        ];

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.zIndex = "9999";
        document.body.appendChild(confetti);

        let y = -20;
        let x = parseFloat(confetti.style.left);
        const speed = Math.random() * 4 + 2;

        const fall = setInterval(() => {
            y += speed;
            x += Math.sin(y / 30);

            confetti.style.top = y + "px";
            confetti.style.left = x + "px";

            if (y > window.innerHeight) {
                clearInterval(fall);
                confetti.remove();
            }
        }, 20);
    }
});