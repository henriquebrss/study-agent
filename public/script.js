const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");

function addMessage(text, type) {
  const div = document.createElement("div");

  if (type === "user") {
    div.classList.add("user-message");
    const bubble = document.createElement("div");
    bubble.classList.add("msg-bubble");
    bubble.textContent = text;
    div.appendChild(bubble);
  } else {
    div.classList.add("bot-message");
    const avatar = document.createElement("span");
    avatar.classList.add("msg-avatar");
    avatar.textContent = "🤖";
    const bubble = document.createElement("div");
    bubble.classList.add("msg-bubble");
    bubble.innerHTML = marked.parse(text);
    div.appendChild(avatar);
    div.appendChild(bubble);
  }

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const thinkingDiv = addMessage("Pensando...", "bot");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    const bubble = thinkingDiv.querySelector(".msg-bubble");

    if (data.message) {
      bubble.innerHTML = marked.parse(data.message);
    } else {
      bubble.textContent = "Não consegui gerar uma resposta.";
    }

  } catch (error) {
    console.error(error);
    const bubble = thinkingDiv.querySelector(".msg-bubble");
    bubble.textContent = "Erro ao conectar com o servidor.";
  }

  messages.scrollTop = messages.scrollHeight;
});