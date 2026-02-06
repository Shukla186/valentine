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

/* ❤️ Yes click final message */
yesBtn.addEventListener("click", () => {
    question.innerText = "Hehehe I knew it! I love you so much❤️🥰";
    noBtn.style.display = "none";
    yesBtn.style.display = "none";
});

/* 💕 Heart animation */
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