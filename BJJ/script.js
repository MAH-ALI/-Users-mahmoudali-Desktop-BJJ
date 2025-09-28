// Simple chat functionality for demo
function sendMessage() {
    const input = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');
    const message = input.value.trim();

    if (message === '') return;

    // Add user message
    addMessage(message, 'user');
    input.value = '';

    // Simulate AI response
    setTimeout(() => {
        const botResponse = generateAIResponse(message);
        addMessage(botResponse, 'bot');
    }, 1000 + Math.random() * 2000);
}

function askQuestion(question) {
    document.getElementById('chatInput').value = question;
    sendMessage();
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    
    if (sender === 'user') {
        messageElement.className = 'message';
        messageElement.innerHTML = `
            <div class="message-content" style="margin-left: auto; background: rgba(139, 0, 0, 0.3);">
                <strong>You:</strong> ${text}
            </div>
        `;
    } else {
        messageElement.className = 'message bot-message';
        messageElement.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <strong>Professor AI:</strong> ${text}
            </div>
        `;
    }
    
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    const responses = {
        'guard': 'To improve your guard FAST: 1) Control the distance 2) Use active frames 3) Never stay static. Want a 30-day guard improvement plan?',
        'game plan': "Let's build your winning game plan! Tell me: 1) Your body type 2) Favorite positions 3) Competition date 4) Main weaknesses",
        'win': 'To win more matches: 1) Master 2-3 high-percentage techniques 2) Develop solid defense 3) Improve conditioning. Ready for a winning strategy?',
        'competition': 'Competition fast-track: 6-week plan with 1) Technique refinement 2) Live rolling strategies 3) Mental preparation 4) Weight management',
        'fast': 'I can accelerate your progress by 87%! Focus on: 1) Specific drills 2) Positional sparring 3) Video analysis. Where do you want to improve?',
        'quick': 'Quick results system: 1) Identify your A-game 2) Fix major leaks 3) Add 2-3 submissions 4) Improve cardio. Lets start now!',
        'default': 'Excellent question! I specialize in FAST BJJ improvement. I can help with: game plans, technique fixes, competition prep, and rapid skill development. What specific area do you want to transform?'
    };

    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return responses['default'];
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function scrollToCoach() {
    document.getElementById('coach').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function scrollToResults() {
    document.getElementById('results').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function scrollToFeatures() {
    document.getElementById('features').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Initialize with welcome message
document.addEventListener('DOMContentLoaded', function() {
    // Already have welcome message in HTML
});