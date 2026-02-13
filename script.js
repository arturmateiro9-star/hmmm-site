let musicStarted = false;
let music = document.getElementById("bgMusic");

function startMusic() {
    if (!musicStarted) {
        music.play();
        music.volume = 0.5;
        musicStarted = true;
    }
}

function toggleMute() {
    music.muted = !music.muted;
}

function volumeUp() {
    if (music.volume < 1) {
        music.volume += 0.1;
    }
}

function volumeDown() {
    if (music.volume > 0) {
        music.volume -= 0.1;
    }
}

function sayYes() {
    let result = document.getElementById("result");
    result.innerHTML = "I knew you would say YES 😍 I love you forever 💕";
    result.classList.remove("hidden");
}

function moveButton() {
    let button = document.querySelector(".no-btn");
    let x = Math.floor(Math.random() * 300) - 150;
    let y = Math.floor(Math.random() * 300) - 150;
    button.style.transform = `translate(${x}px, ${y}px)`;
}

/* 📸 Slideshow */
let images = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
let index = 0;

setInterval(function () {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    document.getElementById("slide").src = images[index];
}, 3000);
