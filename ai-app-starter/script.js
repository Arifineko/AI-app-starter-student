
const inputElement = document.querySelector('.input-js');
const outputElement = document.querySelector('.output-js');
const sendButton = document.querySelector('.send-button');

const API_KEY = env.API_KEY;
const model = 'gemini-2.5-flash'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;

async function sendAiPrompt() {
  const prompt = inputElement.value;
  if (!prompt) return;

  outputElement.value = "AI sedang berpikir...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.candidates[0].content.parts[0].text;
    outputElement.value = aiResponse;

  } catch (error) {
    outputElement.value = "Terjadi kesalahan: " + error.message;
  }
}

sendButton.addEventListener('click', sendAiPrompt);
