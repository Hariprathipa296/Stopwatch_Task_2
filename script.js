let h = 0, m = 0, s = 0, ms = 0;
let timer = null;
let lapCount = 1;

const display = document.getElementById("display");
const progress = document.getElementById("progress");
const quotes = [
    "Make every second count.",
    "Focus beats talent.",
    "Time is power.",
    "Don't waste your life.",
    "Discipline = Freedom."
];

setInterval(() => {
    document.getElementById("quote").innerText =
        quotes[Math.floor(Math.random() * quotes.length)];
}, 7000);

function update() {
    ms++;

    if (ms === 100) { ms = 0; s++; }
    if (s === 60) { s = 0; m++; }
    if (m === 60) { m = 0; h++; }

    display.innerText =
        `${pad(h)}:${pad(m)}:${pad(s)}:${pad(ms)}`;

    let progressValue = (s / 60) * 628;
    progress.style.strokeDashoffset = 628 - progressValue;
}

function pad(num) {
    return num < 10 ? "0" + num : num;
}

function start() {
    if (timer !== null) return;
    timer = setInterval(update, 10);
}

function pause() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    clearInterval(timer);
    timer = null;
    h = m = s = ms = 0;
    lapCount = 1;
    display.innerText = "00:00:00:00";
    progress.style.strokeDashoffset = 628;
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (!timer) return;

    let li = document.createElement("li");
    li.innerText = `Lap ${lapCount++} ➝ ${display.innerText}`;
    document.getElementById("laps").appendChild(li);
}

/* Keyboard Controls */
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") start();
    if (e.key === "r") reset();
    if (e.key === "l") lap();
    if (e.key === "p") pause();
});
