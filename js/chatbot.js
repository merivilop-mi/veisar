document.addEventListener('DOMContentLoaded', () => {
    initChatbot();
});

const chatData = {
    et: {
        greeting: "Tere! 👋 Olen Veisar OÜ virtuaalne assistent. Kuidas saan Teid täna aidata?",
        options: [
            { label: "Milliseid teenuseid pakute?", value: "services" },
            { label: "Kuidas küsida hinnapakkumist?", value: "quote" },
            { label: "Avariiinfo", value: "emergency" },
            { label: "Otsekontakt", value: "contact" }
        ],
        answers: {
            services: "Pakume laia valikut teenuseid:\n1. Küttesüsteemide hooldus ja paigaldus\n2. Vee- ja kanalisatsioonitööd\n3. Kinnisvarahaldus korteriühistutele\nKas soovite täpsemat infot mõne teenuse kohta?",
            quote: "Hinnapakkumise saamiseks täitke palun vorm meie kodulehel või helistage +372 677 9040.",
            emergency: "Avarii korral helistage palun koheselt meie valvetelefonile: +372 677 9040. Teenindame lepingulisi kliente 24/7.",
            contact: "Meie kontaktid:\nTelefon: +372 677 9040\nE-mail: ivarvilop@gmail.com\nAadress: Kadaka tee 1, Tallinn",
            default: "Vabandust, ma ei saanud sellest täpselt aru. Kas soovite, et suunan Teid inimese juurde?"
        },
        inputPlaceholder: "Kirjutage sõnum...",
        sendBtn: "Saada"
    },
    en: {
        greeting: "Hello! 👋 I'm Veisar's virtual assistant. How can I help you today?",
        options: [
            { label: "What services do you offer?", value: "services" },
            { label: "How to get a quote?", value: "quote" },
            { label: "Emergency Info", value: "emergency" },
            { label: "Direct Contact", value: "contact" }
        ],
        answers: {
            services: "We offer a wide range of services:\n1. Heating system maintenance\n2. Water & Sewerage works\n3. Property management\nWould you like more details?",
            quote: "To get a quote, please fill out the form on our contact page or call +372 677 9040.",
            emergency: "For emergencies, please call our hotline immediately: +372 677 9040. We serve contract clients 24/7.",
            contact: "Our contacts:\nPhone: +372 677 9040\nEmail: ivarvilop@gmail.com\nAddress: Kadaka tee 1, Tallinn",
            default: "Sorry, I didn't quite catch that. Would you like to speak to a human?"
        },
        inputPlaceholder: "Type a message...",
        sendBtn: "Send"
    },
    ru: {
        greeting: "Здравствуйте! 👋 Я виртуальный помощник Veisar. Чем могу помочь?",
        options: [
            { label: "Какие услуги вы предлагаете?", value: "services" },
            { label: "Как получить ценовое предложение?", value: "quote" },
            { label: "Аварийная информация", value: "emergency" },
            { label: "Контакты", value: "contact" }
        ],
        answers: {
            services: "Мы предлагаем широкий спектр услуг:\n1. Обслуживание систем отопления\n2. Водоснабжение и канализация\n3. Управление недвижимостью\nХотите узнать подробнее?",
            quote: "Для получения предложения заполните форму на сайте или позвоните по телефону +372 677 9040.",
            emergency: "В случае аварии звоните немедленно: +372 677 9040. Мы обслуживаем договорных клиентов 24/7.",
            contact: "Наши контакты:\nТелефон: +372 677 9040\nEmail: ivarvilop@gmail.com\nАдрес: Kadaka tee 1, Таллинн",
            default: "Извините, я не совсем понял. Хотите связаться с оператором?"
        },
        inputPlaceholder: "Введите сообщение...",
        sendBtn: "Отправить"
    }
};

function initChatbot() {
    // Inject HTML
    const chatbotHTML = `
        <div class="chatbot-widget">
            <button class="chatbot-toggle" id="chatbotToggle">
                💬
            </button>
            <div class="chatbot-window" id="chatbotWindow">
                <div class="chatbot-header">
                    <span>Veisar Assistant</span>
                    <button class="chatbot-close" id="chatbotClose">×</button>
                </div>
                <div class="chatbot-messages" id="chatbotMessages"></div>
                <div class="chatbot-input-area">
                    <input type="text" id="chatbotInput" placeholder="...">
                    <button id="chatbotSend">➤</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    // Event Listeners
    const toggle = document.getElementById('chatbotToggle');
    const windowEl = document.getElementById('chatbotWindow');
    const close = document.getElementById('chatbotClose');
    const input = document.getElementById('chatbotInput');
    const send = document.getElementById('chatbotSend');

    toggle.addEventListener('click', () => {
        windowEl.classList.toggle('active');
        if (windowEl.classList.contains('active') && document.getElementById('chatbotMessages').children.length === 0) {
            sendGreeting();
        }
    });

    close.addEventListener('click', () => {
        windowEl.classList.remove('active');
    });

    send.addEventListener('click', handleUserMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });
}

function sendGreeting() {
    const lang = localStorage.getItem('veisar_lang') || 'et';
    const data = chatData[lang];
    addMessage(data.greeting, 'bot');

    // Add quick options
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'chatbot-options';
    data.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt.label;
        btn.onclick = () => handleOptionClick(opt.value);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('chatbotMessages').appendChild(optionsDiv);

    // Update placeholders
    document.getElementById('chatbotInput').placeholder = data.inputPlaceholder;
}

function handleOptionClick(value) {
    const lang = localStorage.getItem('veisar_lang') || 'et';
    const data = chatData[lang];

    // Find label for value
    const option = data.options.find(o => o.value === value);
    addMessage(option.label, 'user');

    setTimeout(() => {
        addMessage(data.answers[value], 'bot');
    }, 500);
}

function handleUserMessage() {
    const input = document.getElementById('chatbotInput');
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';

    const lang = localStorage.getItem('veisar_lang') || 'et';
    const data = chatData[lang];

    // Very basic keyword matching could go here
    setTimeout(() => {
        addMessage(data.answers.default, 'bot');
    }, 1000);
}

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.innerText = text; // Safe text
    document.getElementById('chatbotMessages').appendChild(div);

    // Scroll to bottom
    const container = document.getElementById('chatbotMessages');
    container.scrollTop = container.scrollHeight;
}
