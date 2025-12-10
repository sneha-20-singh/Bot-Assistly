const sendBtn = document.getElementById("send-btn");
const linkBtn = document.getElementById("link-btn");
const input = document.getElementById("text-area");
const messages = document.getElementById("messages");
const fileInput = document.getElementById("file-input");
const preview = document.getElementById("preview");
const UserAvatar = "/src/userImage.jpg";
const botAvatar = "/src/botImage.jpg";
let imageBase64 = null;

// open file picker when user click link btn
linkBtn.addEventListener("click", () => {
  fileInput.click();
});

//handle image selection
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }
  //allow only images
  if (!file.type.startsWith("image/")) {
    alert("Only images are allowed ❗");
    fileInput.value = "";
    preview.style.display = "none";
  }
  //show preview
  preview.src = URL.createObjectURL(file);
  preview.style.display = "block";

  //convert image to Base64
  const reader = new FileReader();
  reader.onload = async () => {
    imageBase64 = reader.result.split(",")[1];
  };

  reader.readAsDataURL(file);
});

function addUserMessage(prompt, image = null) {
  const userBox = document.createElement("div");
  userBox.classList.add("user-box");
  messages.appendChild(userBox);
  //text message
  if (prompt) {
    const userMessage = document.createElement("p");
    userMessage.classList.add("user-message");
    userMessage.textContent = prompt;
    userBox.appendChild(userMessage);
  }

  //image message
  if (image) {
    const img = document.createElement("img");
    img.classList.add("user-sent-image");
    img.src = image;
    userBox.appendChild(img);
  }
  const userImage = document.createElement("img");
  userImage.classList.add("user-image");
  userImage.src = UserAvatar;
  userBox.appendChild(userImage);
  scrollToBottom();
}
function addBotMessage(text) {
  const botBox = document.createElement("div");
  botBox.classList.add("bot-box");
  messages.appendChild(botBox);
  const botImage = document.createElement("img");
  botImage.classList.add("bot-image");
  botImage.src = botAvatar;
  botBox.appendChild(botImage);
  const botMessage = document.createElement("p");
  botMessage.classList.add("bot-message");
  botMessage.textContent = text;
  botBox.appendChild(botMessage);
  scrollToBottom();
}
function scrollToBottom() {
  messages.scrollTop = messages.scrollHeight;
}

async function getBotReply(prompt, imageBase64 = null) {
  const apiKey = "API_KEY";
  

  console.log(apiKey);
  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
    apiKey;
  let parts = [];
  //add text prompt
  if (prompt) {
    parts.push({ text: prompt });
  }
  //add image if exist
  if (imageBase64) {
    parts.push({
      inline_data: {
        mime_type: "image/jpeg",
        data: imageBase64,
      },
    });
  }
  const body = {
    contents: [{ parts }],
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (err) {
    return "Error: Unable to get response 😔";
  }
}
sendBtn.addEventListener("click", async () => {
  const prompt = input.value.trim();
  if (!prompt && !imageBase64) {
    alert("write Something OR Select an image !");
    return;
  }
  addUserMessage(prompt, preview.style.display !== "none" ? preview.src : null);

  const reply = await getBotReply(prompt, imageBase64);

  addBotMessage(reply);
  //clear input and preview
  input.value = "";
  preview.style.display = "none";
  preview.src = "";
  imageBase64 = null;

  scrollToBottom();
});
