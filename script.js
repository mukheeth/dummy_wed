// Toggle chatbot window
document.getElementById("chatbot-button").addEventListener("click", () => {
  document.getElementById("chatbot-window").style.display = "flex";
});

document.getElementById("close-btn").addEventListener("click", () => {
  document.getElementById("chatbot-window").style.display = "none";
});

// Dummy chatbot interaction
document.getElementById("send-btn").addEventListener("click", () => {
  let userMessage = document.getElementById("user-input").value;
  if (!userMessage) return;

  let messages = document.getElementById("chatbot-messages");
  messages.innerHTML += `<div><b>You:</b> ${userMessage}</div>`;

  // Simulated bot reply
  setTimeout(() => {
    messages.innerHTML += `<div><b>Bot:</b> This is a sample reply to "${userMessage}".</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 500);

  document.getElementById("user-input").value = "";
});
