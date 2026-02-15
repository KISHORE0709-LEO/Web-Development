let time = 300; // 5 minutes
let battery = 85;

// MISSION TIMER FUNCTION
function startMissionTimer() {
    setInterval(() => {
        if (time > 0) {
            time--;
            let minutes = Math.floor(time / 60);
            let seconds = time % 60;
            document.getElementById('timer').innerText = 
                (minutes < 10 ? "0" + minutes : minutes) + ":" + 
                (seconds < 10 ? "0" + seconds : seconds);
        }
    }, 1000);
}

// DEPLOY MODULE FUNCTION
function deployModule() {
    let statusPanel = document.querySelector(".status-panel");
    statusPanel.innerHTML = "<h2>📡 Mission Status</h2><p><strong>Status:</strong> Science Module Deployed ✅</p>";
    
    // Battery drain effect
    let batteryBar = document.getElementById('battery-bar');
    let batteryText = document.getElementById('battery-text');
    let interval = setInterval(() => {
        if (battery > 10) {
            battery -= 5;
            batteryBar.style.width = battery + "%";
            batteryText.innerText = battery + "%";
        } else {
            clearInterval(interval);
        }
    }, 1000);
}

startMissionTimer();



