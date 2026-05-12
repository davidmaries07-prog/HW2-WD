// chatbot.js

// 1. Question Bank (Array of Objects)
const questionBank = [
    { 
        keyword: "skills", 
        answer: "David's technical stack includes Python, C/C++, TypeScript, and React Native." // [cite: 9, 10, 11, 12]
    },
    { 
        keyword: "education", 
        answer: "He is currently a first-year student at WUT Timisoara, pursuing a BS in Artificial Intelligence." // [cite: 30]
    },
    { 
        keyword: "projects", 
        answer: "Key projects: 'The Volunteer' (React Native), 'CTF Tool Automation' (Python), and a 'Food Delivery System' (C)." // [cite: 34, 39, 44]
    }
];

const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatWindow = document.getElementById('chat-window');

// 2. Function to add messages to DOM
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;
    
    chatWindow.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// 3. Form Submit Event Handling
chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const query = userInput.value.toLowerCase().trim();
    if (!query) return;

    // Display user message
    addMessage(userInput.value, 'user');
    
    // Clear input
    userInput.value = '';

    // Simple matching logic
    let botResponse = "I am sorry, I don't understand that. Try 'skills', 'education', or 'projects'.";
    
    for (let item of questionBank) {
        if (query.includes(item.keyword)) {
            botResponse = item.answer;
            break;
        }
    }

    // Delay bot response for realism
    setTimeout(() => {
        addMessage(botResponse, 'bot');
    }, 500);
});