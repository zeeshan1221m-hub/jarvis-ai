const CONFIG = {
  appName: "JARVIS AI",
  version: "1.0"
};

async function askJarvis(message) {
  if (!message || !message.trim()) {
    return "Please enter a message.";
  }

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    if (!response.ok) {
      throw new Error("AI connection failed");
    }

    const data = await response.json();
    return data.reply || "No response received.";
  } catch (error) {
    console.error(error);
    return "Jarvis AI server is not connected yet.";
  }
}

window.askJarvis = askJarvis;

console.log("JARVIS AI loaded successfully!");
