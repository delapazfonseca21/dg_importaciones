const openModalBtn = document.querySelector('.open-modal-btn');
const modalContainer = document.getElementById('modalContainer');
const closeModalBtn = document.querySelector('.close-btn');


openModalBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    modalContainer.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    modalContainer.style.display = 'none';
});


window.addEventListener('click', (e) => {
    if (e.target == modalContainer) {
        modalContainer.style.display = 'none';
    }
});



const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=AIzaSyDeCxZnvs_nWLpWzGqejqHPeMppQ6mZ234";

async function sendMessage() {
    const userInput = document.getElementById('userInput').value;
    if (userInput.trim() === "") return;

    addMessageToChat("user", userInput);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
    contents: [{
        parts: [{ text: userInput }]
    }],
    systemInstruction: {
        parts: [{
            text: "Eres un asesor de vehículos. Responde de forma breve. Solo habla de autos y no respondas a temas que no sean sobre autos. Si te preguntan algo fuera de tema, responde: 'Lo siento, solo puedo hablar sobre vehículos'."
        }]
    }
})
        });

        const data = await response.json();

        // Validar que la respuesta contenga los datos esperados
        if (data.candidates && data.candidates.length > 0 && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts.length > 0) {
            const botResponse = data.candidates[0].content.parts[0].text;
            addMessageToChat("bot", botResponse);
        } else {
            console.error("Error: La respuesta de la IA está vacía o es inválida.");
            console.log(data); // Muestra la respuesta completa en la consola
            addMessageToChat("bot", "Lo siento, la respuesta de la IA no fue válida. Por favor, intenta hacer otra pregunta.");
        }
    } catch (error) {
        console.error("Error al obtener la respuesta de la IA:", error);
        addMessageToChat("bot", "Lo siento, no pude procesar tu solicitud en este momento. Por favor, inténtalo de nuevo más tarde.");
    }

    // Limpia el campo de entrada
    document.getElementById('userInput').value = "";
}

function addMessageToChat(sender, message) {
    const messagesDiv = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);
    messageElement.textContent = message;
    messagesDiv.appendChild(messageElement);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}