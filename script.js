const video = document.getElementById("mainVideo");

let noCount = 0;

const noTexts = [
    "Are you sure?",
    "Are you REALLY sure?",
    "Think again 😢",
    "Last chance!",
    "You have no choice 😈"
];

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");
const image = document.getElementById("mainImage");

noBtn.addEventListener("click", () => {
    noCount++;

    if (noCount < noTexts.length) {
        question.textContent = noTexts[noCount];
        noBtn.style.fontSize = `${18 + noCount * 8}px`;
        noBtn.style.padding = `${10 + noCount * 4}px ${20 + noCount * 6}px`;
    } else {
        question.textContent = "You have no choice 😈";
        noBtn.style.display = "none";
    }
});

yesBtn.addEventListener("click", () => {
    question.textContent = "YAY 💖";
    question.classList.add("yayText");

    // hide the video
    video.style.display = "none";

    // show the pictures
    document.getElementById("yayGallery").classList.remove("hidden");

    // hide buttons
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
});



