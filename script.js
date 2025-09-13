let chatBox = document.getElementById("chat-box");
let userInput = document.getElementById("user-input");
let sendBtn = document.getElementById("send-btn");

async function getBotResponse(userText) {
  const res = await fetch("data.json");
  const data = await res.json();

  let reply = "I'm not sure about that. 🤔 Could you try asking in a different way?";

  userText = userText.toLowerCase();

  // check for matching keywords
  for (let key in data) {
    if (userText.includes(key)) {
      reply = data[key];
      break;
    }
  }

  return reply;
}

function addMessage(text, sender) {
  let msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", async () => {
  let text = userInput.value.trim();
  if (text === "") return;

  addMessage(text, "user");
  userInput.value = "";

  let reply = await getBotResponse(text);
  setTimeout(() => addMessage(reply, "bot"), 500);
});

userInput.addEventListener("keypress", async (e) => {
  if (e.key === "Enter") sendBtn.click();
});
