window.onload = function () {
    let audio = new Audio("bg-music.mp3");
    audio.loop = true;
    audio.volume = 0.15;
    audio.play().catch(() => {});
};

function checkAnswer(id, correct) {
    let val = document.getElementById(id).value;
    alert(val === correct ? "✅ Correct!" : "❌ Try again!");
}