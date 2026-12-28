
/* =========================================
   SYSTEM REBOOT ANIMATION
========================================= */

let rebootTimer = null;

function startRebootAnimation() {

    const rebootScreen = document.getElementById("rebootScreen");

    if (!rebootScreen) {
        console.error("Reboot screen not found.");
        return;
    }

    // Prevent multiple reboot animations.
    if (rebootScreen.classList.contains("active")) {
        return;
    }

    rebootScreen.classList.add("active");
    rebootScreen.setAttribute("aria-hidden", "false");

    // Return to the original portfolio after 11.5 seconds.
    rebootTimer = setTimeout(function() {

        rebootScreen.classList.remove("active");
        rebootScreen.setAttribute("aria-hidden", "true");

        rebootTimer = null;

    }, 11500);

}
