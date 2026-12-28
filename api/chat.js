




export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {

        const { message, previousInteractionId } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        if (message.length > 1000) {
            return res.status(400).json({
                error: "Message is too long"
            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "Gemini API key is not configured"
            });
        }

        const requestBody = {
            model: "gemini-3.8-flash",
            input: message
        };

        if (
            typeof previousInteractionId === "string" &&
            previousInteractionId.length <= 200
        ) {
            requestBody.previous_interaction_id = previousInteractionId;
        }

        const geminiResponse = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/interactions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify(requestBody)
            }
        );

        const data = await geminiResponse.json();

        if (!geminiResponse.ok) {
            console.error("Gemini API error:", data);

            return res.status(502).json({
                error: "Gemini could not process your message."
            });
        }

        const reply = data.steps
    ?.filter(step => step.type === "model_output")
    .flatMap(step => step.content || [])
    .filter(item => item.type === "text")
    .map(item => item.text)
    .join("\n") || "";

return res.status(200).json({
    reply: reply,
    interactionId: data.id
});

    } catch (error) {

        console.error("Server error:", error);

        return res.status(500).json({
            error: "Something went wrong."
        });

    }
}

