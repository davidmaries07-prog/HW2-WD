const questionBank = [
    { 
        keyword: "skills", 
        answer: "David's technical stack includes Python, C/C++, TypeScript, and React Native." 
    },
    { 
        keyword: "education", 
        answer: "He is currently a first-year student at WUT Timisoara, pursuing a BS in Artificial Intelligence." 
    },
    { 
        keyword: "projects", 
        answer: "Key projects: 'The Volunteer' (React Native), 'CTF Tool Automation' (Python), and a 'Food Delivery System' (C)." 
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

chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const query = userInput.value.toLowerCase().trim();
    if (!query) return;

    addMessage(userInput.value, 'user');
    
    // clear input
    userInput.value = '';

    let botResponse = "I am sorry, I don't understand that. Try 'skills', 'education', or 'projects'.";
    
    for (let item of questionBank) {
        if (query.includes(item.keyword)) {
            botResponse = item.answer;
            break;
        }
    }

    // delay raspunsuri
    setTimeout(() => {
        addMessage(botResponse, 'bot');
    }, 500);
});