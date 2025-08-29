chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log("📩 Received message in background:", message);
    if (message.action === "analyzeText") {
        // Log the post text to the console
        console.log("📜 Post content received for analysis:", message.text);

        fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: message.text })
        })
        .then(response => response.json())
        .then(data => {
            console.log("✅ RF Model Prediction (background.js):", data.prediction);
            sendResponse({ result: data.prediction });
        })
        .catch(error => {
            console.error("❌ Error calling model API:", error);
            sendResponse({ result: "error" });
        });

        return true;  // Return true to indicate async response
    }
});
