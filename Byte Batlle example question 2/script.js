document.addEventListener("DOMContentLoaded", function () {
    let activateBtn = document.getElementById("activate-btn");
    let signalStrength = document.getElementById("signal-strength");
    let signalBar = document.getElementById("signal-bar");
    let malfunctionAlert = document.getElementById("malfunction-alert");
    let statusMessage = document.getElementById("status-message");
    let countdownDisplay = document.getElementById("countdown");

    let timeLeft = 2400; // 40 minutes in seconds
    let signal = 0;
    let timerRunning = true;

    function updateTimer() {
        if (timeLeft > 0) {
            timeLeft--;
            let minutes = Math.floor(timeLeft / 60);
            let seconds = timeLeft % 60;
            countdownDisplay.innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        } else {
            timerRunning = false;
            statusMessage.innerHTML = "🛑 Mission Failed! Earth is cut off!";
            malfunctionAlert.style.background = "black";
        }
    }

    setInterval(() => {
        if (timerRunning) updateTimer();
    }, 1000);

    activateBtn.addEventListener("click", function () {
        let interval = setInterval(() => {
            if (signal < 100) {
                signal += 10;
                signalStrength.innerText = signal + "%";
                signalBar.style.width = signal + "%";
                signalBar.style.background = signal < 50 ? "red" : signal < 80 ? "yellow" : "lime";
            } else {
                clearInterval(interval);
                malfunctionAlert.style.display = "none";
                statusMessage.innerHTML = "✅ Relay Fully Operational! Earth is Reconnected!";
                timerRunning = false;
            }
        }, 1000);
    });
});
