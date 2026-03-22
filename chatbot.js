// MindMate Chatbot
class MindMateChatbot {
    constructor() {
        this.conversationHistory = JSON.parse(localStorage.getItem('conversationHistory')) || [];
        this.initChatbot();
    }

    initChatbot() {
        const chatWidget = document.createElement('div');
        chatWidget.id = 'chatbot-widget';
        chatWidget.className = 'feature-widget';
        chatWidget.style.cssText = 'display: none;';

        chatWidget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-comments"></i> MindMate AI Chat</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" id="chat-messages" style="height: 400px; display: flex; flex-direction: column;">
                <div style="flex: 1; overflow-y: auto; margin-bottom: 1rem;">
                    <div id="messages-container"></div>
                </div>
                <div style="display: flex; gap: 0.5rem;">
                    <input type="text" id="chat-input" placeholder="Viết gì đó ở đây..." style="flex: 1; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px;">
                    <button id="send-btn" onclick="window.mindmateChatbot.sendMessage()" style="padding: 10px 20px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">Gửi</button>
                </div>
            </div>
        `;

        document.body.appendChild(chatWidget);
        this.loadMessages();

        document.getElementById('send-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();

        if (!message) return;

        this.addMessage('user', message);
        input.value = '';

        setTimeout(() => {
            this.showTypingIndicator();
            setTimeout(() => {
                this.removeTypingIndicator();
                const response = this.generateResponse(message);
                this.addMessage('ai', response);
            }, 1000 + Math.random() * 1000);
        }, 100);
    }

    generateResponse(message) {
        const lowerMsg = message.toLowerCase();
        
        const responses = {
            stress: ['Stress là bình thường. Hãy thử bài tập thở sâu: hít vào 4 giây, giữ 4 giây, thở ra 4 giây.', 'Tôi hiểu bạn đang căng thẳng. Có chuyện gì khiến bạn lo lắng không?', 'Stress quá sẽ gây ảnh hưởng đến sức khỏe. Hãy tìm một nơi yên tĩnh và thư giãn.'],
            sad: ['Tôi thấu hiểu cảm xúc của bạn. Bạn có muốn chia sẻ điều gì khiến bạn buồn?', 'Buồn là bình thường, nhưng đừng để nó kéo dài. Hãy làm việc gì đó yêu thích của bạn.', 'Tôi ở đây lắng nghe. Bạn muốn nói gì?'],
            anxiety: ['Lo âu có thể kiểm soát được. Hãy liệt kê những lo lắng của bạn ra giấy.', 'Khi lo âu đến, hãy tập trung vào hiện tại, không phải tương lai.', 'Có cách gì giúp bạn bình tĩnh lại không?'],
            sleep: ['Giấc ngủ khó khăn? Hãy tránh các màn hình trước khi ngủ 1 giờ.', 'Ngủ đủ 7-8 giờ rất quan trọng. Bạn đang ngủ bao nhiêu giờ?', 'Tôi có thể gợi ý một số bài tập thư giãn trước khi ngủ.'],
            happy: ['Tuyệt vời! Tôi rất vui vì bạn vui vẻ! 😊', 'Hạnh phúc là một cảm xúc quý báu. Hãy ghi nhớ cảm giác này.', 'Điều gì khiến bạn vui lên? Chia sẻ với tôi nhé!'],
            help: ['Tôi có thể giúp bạn với: Theo dõi tâm trạng, bài tập thở, nhật ký, và hơn thế nữa!', 'Bạn cần gì? Tôi ở đây để hỗ trợ.', 'Có gì tôi có thể giúp bạn hôm nay?'],
            suicide: ['🚨 NẾU BẠN CÓ TƯ TƯỞNG TỰ TỬ, LIÊN HỆ NGAY:\n📞 Tổng đài 111 hoặc 1122\n\nBạn rất quan trọng và xứng đáng được giúp đỡ. Bạn không cô đơn!']
        };

        for (const [key, msgs] of Object.entries(responses)) {
            if (lowerMsg.includes(key)) {
                return msgs[Math.floor(Math.random() * msgs.length)];
            }
        }

        return 'Tôi hiểu bạn. Hãy kể thêm chi tiết để tôi có thể giúp bạn tốt hơn.';
    }

    addMessage(sender, text) {
        this.conversationHistory.push({ sender, text, timestamp: new Date() });
        localStorage.setItem('conversationHistory', JSON.stringify(this.conversationHistory));

        const container = document.getElementById('messages-container');
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            margin-bottom: 1rem;
            display: flex;
            ${sender === 'user' ? 'justify-content: flex-end;' : 'justify-content: flex-start;'}
        `;

        const bubble = document.createElement('div');
        bubble.style.cssText = `
            max-width: 70%;
            padding: 10px 15px;
            border-radius: 12px;
            word-wrap: break-word;
            white-space: pre-wrap;
            ${sender === 'user' 
                ? 'background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white;' 
                : 'background: #f1f5f9; color: #1e293b;'}
        `;
        bubble.textContent = text;
        messageDiv.appendChild(bubble);
        container.appendChild(messageDiv);

        container.parentElement.scrollTop = container.parentElement.scrollHeight;
    }

    showTypingIndicator() {
        const container = document.getElementById('messages-container');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.style.cssText = 'margin-bottom: 1rem; color: #64748b;';
        typingDiv.textContent = '🤖 AI đang viết...';
        container.appendChild(typingDiv);
        container.parentElement.scrollTop = container.parentElement.scrollHeight;
    }

    removeTypingIndicator() {
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
    }

    loadMessages() {
        const container = document.getElementById('messages-container');
        container.innerHTML = '';
        this.conversationHistory.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.style.cssText = `
                margin-bottom: 1rem;
                display: flex;
                ${msg.sender === 'user' ? 'justify-content: flex-end;' : 'justify-content: flex-start;'}
            `;
            const bubble = document.createElement('div');
            bubble.style.cssText = `
                max-width: 70%;
                padding: 10px 15px;
                border-radius: 12px;
                word-wrap: break-word;
                ${msg.sender === 'user' 
                    ? 'background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white;' 
                    : 'background: #f1f5f9; color: #1e293b;'}
            `;
            bubble.textContent = msg.text;
            messageDiv.appendChild(bubble);
            container.appendChild(messageDiv);
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateChatbot = new MindMateChatbot();
});
