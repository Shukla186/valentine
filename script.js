let noBtn = document.getElementById("noBtn");
let yesBtn = document.getElementById("yesBtn");
let question = document.getElementById("question");

/* 😈 No button bhagega */
noBtn.addEventListener("mouseover", () => {
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

/* 🎆 CONFETTI / FIREWORKS FUNCTION */
function blastConfetti() {
    for (let i = 0; i < 120; i++) {
        let confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.innerText = "🎆";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = Math.random() * 100 + "vh";
        confetti.style.animationDuration = (Math.random() * 2 + 1) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

/* ❤️ Yes click final message + fireworks */
yesBtn.addEventListener("click", () => {
    question.innerText = "Hehehe I knew it! I love you so much ❤️🥰";
    noBtn.style.display = "none";
    yesBtn.style.display = "none";
    blastConfetti(); // 🎆 BOOM BOOM
});

/* 💕 Heart animation (tumhara existing) */
function createHeart() {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 300);