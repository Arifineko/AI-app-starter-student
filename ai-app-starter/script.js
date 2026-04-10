
const inputElement = document.querySelector('.input-js');
const outputElement = document.querySelector('.output-js');
const sendButton = document.querySelector('.send-button');

const API_KEY = env.API_KEY;
const model = 'gemini-2.5-flash'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;


