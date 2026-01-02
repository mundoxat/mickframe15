const chatBox = document.getElementById("chatBox");
const input = document.getElementById("msg");

function send() {
  if (!input.value.trim()) return;

  addMsg(input.value, "me");
  input.value = "";

  setTimeout(() => {
    addMsg("Mesaj primit! ✔", "bot");
  }, 700);
}

function addMsg(text, cls) {
  const div = document.createElement("div");
  div.className = "msg " + cls;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
