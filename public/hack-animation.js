
/* =========================================
   CYBERSECURITY BREACH ANIMATION
========================================= */

const hackScreen = document.getElementById("hackScreen");

const hackStatus = document.getElementById("hackStatus");

const hackMessage = document.getElementById("hackMessage");

const hackProgressBar = document.getElementById("hackProgressBar");

const hackPercentage = document.getElementById("hackPercentage");

const hackLogs = document.getElementById("hackLogs");


let hackRunning = false;


function startHackAnimation() {

    if (!hackScreen || hackRunning) return;

    hackRunning = true;

    hackScreen.classList.add("hack-active");

    hackScreen.setAttribute("aria-hidden", "false");

    hackStatus.textContent = "SYSTEM COMPROMISED";

    hackMessage.textContent = "UNAUTHORIZED ACCESS DETECTED";

    hackProgressBar.style.width = "0%";

    hackPercentage.textContent = "0%";

    hackLogs.innerHTML = "";

    const initialLogs = [
        "Initializing security scan...",
        "Establishing encrypted connection..."
    ];

    initialLogs.forEach(function(message) {
        addHackLog(message);
    });


    let progress = 0;

    const progressInterval = setInterval(function() {

        progress += 1;

        hackProgressBar.style.width = progress + "%";

        hackPercentage.textContent = progress + "%";

        if (progress >= 100) {
            clearInterval(progressInterval);
        }

    }, 120);


    setTimeout(function() {

        hackMessage.textContent = "SCANNING NETWORK PORTS...";

        addHackLog("Scanning network infrastructure...");

        addHackLog("Suspicious activity detected!");

    }, 1500);


    setTimeout(function() {

        hackMessage.textContent = "BYPASSING SECURITY LAYERS...";

        hackStatus.textContent = "FIREWALL OVERRIDE";

        addHackLog("Attempting firewall override...");

        addHackLog("Security layers being bypassed...");

    }, 2800);


    setTimeout(function() {

        hackMessage.textContent = "EXECUTING SYSTEM RECOVERY...";

        hackStatus.textContent = "RECOVERY INITIATED";

        addHackLog("Restoring security protocols...");

        addHackLog("Re-establishing secure connection...");

    }, 4800);


    setTimeout(function() {

        hackStatus.textContent = "SYSTEM SECURED";

        hackMessage.textContent = "SYSTEM RESTORED SUCCESSFULLY";

        addHackLog("Threat neutralized.");

        addHackLog("All systems operational.");

    }, 6600);


    setTimeout(function() {

        clearInterval(progressInterval);

        hackScreen.classList.remove("hack-active");

        hackScreen.setAttribute("aria-hidden", "true");

        hackRunning = false;

    }, 7600);

}


function addHackLog(message) {

    const log = document.createElement("p");

    log.textContent = "> " + message;

    hackLogs.appendChild(log);

}
