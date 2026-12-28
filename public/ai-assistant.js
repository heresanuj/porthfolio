const aiButton = document.getElementById("aiButton");
const aiChat = document.getElementById("aiChat");
const aiClose = document.getElementById("aiClose");

aiButton.addEventListener("click", function () {
    aiChat.classList.toggle("active");
});

aiClose.addEventListener("click", function () {
    aiChat.classList.remove("active");
});


/* =========================================
   AI CHAT FUNCTIONALITY
========================================= */

const aiMessage = document.getElementById("aiMessage");
const aiSend = document.getElementById("aiSend");
const aiChatContent = document.querySelector(".ai-chat-content");

let previousInteractionId = null;


/* DISPLAY CHAT MESSAGE */


function displayMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.classList.add(sender);

    // Convert Markdown into safe HTML
    const formattedMessage = message
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/^\s*\*\s+/gm, "• ")
        .replace(/\n/g, "<br>");

    messageElement.innerHTML = formattedMessage;

    aiChatContent.appendChild(messageElement);

    aiChatContent.scrollTop = aiChatContent.scrollHeight;
}



/* SEND MESSAGE TO GEMINI */

async function sendAIMessage() {

    const message = aiMessage.value.trim();

    if (message === "") {
        return;
    }

    displayMessage(message, "ai-user-message");

    aiMessage.value = "";
    aiSend.disabled = true;
    aiSend.textContent = "WAIT...";

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                previousInteractionId: previousInteractionId
            })

        });

         const data = await response.json();
          if (!response.ok) {

           if (response.status === 503) {
             throw new Error(
             "Gemini is experiencing high demand. Please wait 30 seconds and try again."
        );
    }

    if (response.status === 429) {
        throw new Error(
            "Too many requests. Please wait before trying again."
        );
    }

    throw new Error(data.error || "Request failed.");
}

        if (!data.reply) {
            throw new Error("Gemini returned an empty response.");
        }

        previousInteractionId = data.interactionId;

        displayMessage(data.reply, "ai-bot-message");

    } catch (error) {

        console.error("AI Assistant Error:", error);
        displayMessage(
        error.message || "Unable to connect right now. Please try again.",
        "ai-error-message"
);

    }

    finally {

        aiSend.disabled = false;
        aiSend.textContent = "ASK";
        aiMessage.focus();

    }

}


/* ASK BUTTON */

aiSend.addEventListener("click", sendAIMessage);


/* ENTER KEY */

aiMessage.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        sendAIMessage();
    }

});
