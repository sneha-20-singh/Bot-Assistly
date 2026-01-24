
---

# 🤖 AI Chatbot with Image Understanding

A modern web-based chatbot that allows users to send text messages and upload images, then receive intelligent AI responses powered by Google Gemini.

This project focuses on a clean UI, smooth chat experience.

---

## ✨ Features

* Send text messages
* Upload only image files
* Image preview before sending
* Image appears in chat after clicking Send
* Bot can understand and describe images
* User & Bot profile avatars
* Auto scroll chat
* Preview clears after message is sent

---

## 🧠 AI Capabilities

The chatbot can:

* Reply to normal text conversations
* Analyze uploaded images
* Generate smart responses using Gemini AI

---

## 🛠 Technologies Used

* HTML — Structure
* CSS — Styling & Chat UI
* JavaScript — Chat logic
* Gemini API — AI responses
  
---

## 📁 Project Structure
```
AI-Chatbot/
│
├── index.html      # Main UI
├── style.css       # Chat design
├── script.js       # Chat logic + Gemini API
├── README.md       # Project documentation
│
└── src/
    ├── userImage.jpg   # User avatar
    └── botImage.jpg    # Bot avatar
```
---

## 🔄 How It Works

1. User types a message OR selects an image.
2. Image preview appears (not sent yet).
3. User clicks Send.
4. The app:

   * Adds the message/image to chat
   * Converts image to Base64
   * Sends request to Gemini API
5. AI response appears as bot message.
6. Image preview disappears after sending.

---

## 🔐 API Key Setup

Open script.js and replace:
```
const apiKey = "API_KEY";
```
with your real key:
```
const apiKey = "YOUR_GEMINI_API_KEY";
```
⚠️ Do not expose your API key publicly. Use a backend server in production.

---

## ▶️ How to Run

Just open:
```
index.html
```
in your browser.

---

## 💡 Future Improvements

* Typing animation
* Loading indicator while AI responds
* Chat history storage

---

## 👩‍💻 Author

Sneha Singh

Beginner Web Developer
---

⭐ This project is created for learning and practice purposes.
