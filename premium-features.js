// MindMate Premium Features
class MindMatePremiumFeatures {
    constructor() {
        this.initInsights();
        this.initJournal();
        this.initSleepGuide();
        this.initMeditation();
        this.initAdviceLibrary();
        this.initStreaks();
        this.initGoals();
        this.initTrends();
    }

    initInsights() {
        const widget = document.createElement('div');
        widget.id = 'insights-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-chart-line"></i> Phân tích cá nhân</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" id="insights-content"></div>
        `;
        document.body.appendChild(widget);
        this.loadInsights();
    }

    loadInsights() {
        const history = JSON.parse(localStorage.getItem('moodHistory')) || [];
        const avg = history.length > 0 ? (history.reduce((sum, m) => sum + m.level, 0) / history.length).toFixed(1) : 0;
        
        let recommendation = 'Bạn đang ổn định. Tiếp tục duy trì!';
        if (avg < 2) recommendation = 'Bạn đang gặp khó khăn. Hãy liên hệ với chuyên gia.';
        else if (avg < 3) recommendation = 'Bạn cần chú ý đến sức khỏe tâm thần của mình.';
        else if (avg > 4) recommendation = 'Tuyệt vời! Bạn đang trong trạng thái tốt!';

        document.getElementById('insights-content').innerHTML = `
            <h4>📊 Phân tích 7 ngày gần đây</h4>
            <p><strong>Tâm trạng trung bình:</strong> ${avg}/5</p>
            <p><strong>Tổng lần ghi lại:</strong> ${history.length}</p>
            <p><strong>💡 Gợi ý:</strong> ${recommendation}</p>
        `;
    }

    initJournal() {
        const widget = document.createElement('div');
        widget.id = 'journal-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-book"></i> Nhật ký cá nhân</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <textarea id="journal-entry" placeholder="Viết những gì bạn cảm thấy..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 100px; margin-bottom: 10px; resize: none;"></textarea>
                <button onclick="window.mindmatePremium.saveJournal()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer; margin-bottom: 1rem;">💾 Lưu mục nhập</button>
                <div id="journal-list" style="max-height: 300px; overflow-y: auto;"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadJournal();
    }

    saveJournal() {
        const entry = document.getElementById('journal-entry').value;
        if (!entry) return;

        const entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
        entries.push({ text: entry, timestamp: new Date() });
        localStorage.setItem('journalEntries', JSON.stringify(entries));
        document.getElementById('journal-entry').value = '';
        this.loadJournal();
        showNotification('✅ Mục nhập đã lưu!', 'success');
    }

    loadJournal() {
        const entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
        const listDiv = document.getElementById('journal-list');
        listDiv.innerHTML = '';
        entries.reverse().forEach((entry, idx) => {
            const entryEl = document.createElement('div');
            entryEl.style.cssText = 'background: #f8fafc; padding: 10px; border-radius: 8px; margin-bottom: 10px;';
            entryEl.innerHTML = `
                <p style="margin: 0 0 5px; color: #1e293b; font-weight: 600;">${new Date(entry.timestamp).toLocaleDateString()}</p>
                <p style="margin: 0; color: #64748b; font-size: 0.9rem;">${entry.text.substring(0, 100)}...</p>
            `;
            listDiv.appendChild(entryEl);
        });
    }

    initSleepGuide() {
        const widget = document.createElement('div');
        widget.id = 'sleep-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-moon"></i> Hướng dẫn giấc ngủ</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>😴 Mẹo để ngủ ngon</h4>
                <ul style="list-style: none; padding: 0;">
                    <li>✅ Tạo thói quen: Đi ngủ cùng một lúc mỗi ngày</li>
                    <li>✅ Tránh màn hình 1 giờ trước khi ngủ</li>
                    <li>✅ Giữ phòng mát, tối và yên tĩnh</li>
                    <li>✅ Tập thể dục nhưng không trước giờ ngủ</li>
                    <li>✅ Tránh caffeine sau 3 giờ chiều</li>
                </ul>
            </div>
        `;
        document.body.appendChild(widget);
    }

    initMeditation() {
        const widget = document.createElement('div');
        widget.id = 'meditation-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-spa"></i> Thiền định hướng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>⏰ Chọn thời gian thiền:</h4>
                <button onclick="window.mindmatePremium.startMeditation(5)" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">5 phút</button>
                <button onclick="window.mindmatePremium.startMeditation(10)" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">10 phút</button>
                <button onclick="window.mindmatePremium.startMeditation(15)" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">15 phút</button>
                <button onclick="window.mindmatePremium.startMeditation(20)" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">20 phút</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    startMeditation(minutes) {
        showNotification(`🧘 Thiền ${minutes} phút bắt đầu...`, 'success');
    }

    initAdviceLibrary() {
        const widget = document.createElement('div');
        widget.id = 'advice-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-lightbulb"></i> Thư viện lời khuyên</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" id="advice-content"></div>
        `;
        document.body.appendChild(widget);
        this.loadAdvice();
    }

    loadAdvice() {
        const advices = {
            'Sức khỏe': [
                '💪 Tập thể dục 30 phút mỗi ngày giảm stress',
                '🥗 Ăn thức ăn lành mạnh tăng năng lượng',
                '💧 Uống 8 ly nước mỗi ngày'
            ],
            'Quan hệ': [
                '💬 Nói chuyện mở với người bạn tin tưởng',
                '🤝 Dành thời gian cho những người yêu thương',
                '❤️ Thể hiện tình cảm của bạn'
            ],
            'Công việc': [
                '📝 Lập danh sách việc cần làm',
                '⏰ Chia công việc thành những phần nhỏ',
                '🎯 Đặt mục tiêu rõ ràng'
            ],
            'Tích cực': [
                '🌞 Mỗi ngày là một cơ hội mới',
                '😊 Hãy tươi cười nhiều hơn',
                '🙏 Biết ơn những gì bạn có'
            ]
        };

        const content = document.getElementById('advice-content');
        content.innerHTML = '';
        for (const [category, items] of Object.entries(advices)) {
            const catDiv = document.createElement('div');
            catDiv.style.cssText = 'margin-bottom: 1rem;';
            catDiv.innerHTML = `<h5 style="color: #7c3aed; margin-bottom: 0.5rem;">${category}</h5>`;
            items.forEach(item => {
                const itemEl = document.createElement('p');
                itemEl.style.cssText = 'margin: 0.5rem 0; color: #64748b; font-size: 0.9rem;';
                itemEl.textContent = item;
                catDiv.appendChild(itemEl);
            });
            content.appendChild(catDiv);
        }
    }

    initStreaks() {
        const widget = document.createElement('div');
        widget.id = 'streaks-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-fire"></i> Chuỗi ngày liên tiếp</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); color: white; padding: 2rem; border-radius: 12px; text-align: center;">
                    <h1 style="margin: 0; font-size: 3rem;">🔥 7</h1>
                    <p style="margin: 0.5rem 0; font-size: 1.1rem;">Ngày liên tiếp</p>
                    <p style="margin: 0; font-size: 0.9rem;">Giữ thói quen tốt lên!</p>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    initGoals() {
        const widget = document.createElement('div');
        widget.id = 'goal-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-bullseye"></i> Đặt mục tiêu</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <input type="text" id="goal-input" placeholder="Mục tiêu của bạn..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px;">
                <button onclick="window.mindmatePremium.addGoal()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer; margin-bottom: 1rem;">➕ Thêm mục tiêu</button>
                <div id="goals-list"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadGoals();
    }

    addGoal() {
        const input = document.getElementById('goal-input');
        const goal = input.value.trim();
        if (!goal) return;

        const goals = JSON.parse(localStorage.getItem('userGoals')) || [];
        goals.push({ text: goal, progress: 0, timestamp: new Date() });
        localStorage.setItem('userGoals', JSON.stringify(goals));
        input.value = '';
        this.loadGoals();
        showNotification('✅ Mục tiêu đã thêm!', 'success');
    }

    loadGoals() {
        const goals = JSON.parse(localStorage.getItem('userGoals')) || [];
        const listDiv = document.getElementById('goals-list');
        listDiv.innerHTML = '';
        goals.forEach((goal, idx) => {
            const goalEl = document.createElement('div');
            goalEl.style.cssText = 'background: #f8fafc; padding: 10px; border-radius: 8px; margin-bottom: 10px;';
            goalEl.innerHTML = `
                <p style="margin: 0 0 10px; color: #1e293b; font-weight: 600;">${goal.text}</p>
                <div style="background: #e2e8f0; height: 8px; border-radius: 4px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); height: 100%; width: ${goal.progress}%;"></div>
                </div>
            `;
            listDiv.appendChild(goalEl);
        });
    }

    initTrends() {
        const widget = document.createElement('div');
        widget.id = 'trends-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-chart-bar"></i> Xu hướng tâm trạng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" id="trends-content"></div>
        `;
        document.body.appendChild(widget);
        this.loadTrends();
    }

    loadTrends() {
        const history = JSON.parse(localStorage.getItem('moodHistory')) || [];
        const last7Days = history.slice(-7);
        
        let trend = '→ Ổn định';
        if (last7Days.length > 0) {
            const lastAvg = last7Days.slice(-3).reduce((s, m) => s + m.level, 0) / 3;
            const firstAvg = last7Days.slice(0, 3).reduce((s, m) => s + m.level, 0) / 3;
            if (lastAvg > firstAvg) trend = '↑ Đang cải thiện';
            else if (lastAvg < firstAvg) trend = '↓ Cần chú ý';
        }

        document.getElementById('trends-content').innerHTML = `
            <h4>📈 7 ngày gần đây</h4>
            <p><strong>Xu hướng:</strong> ${trend}</p>
            <p><strong>Dữ liệu:</strong> ${last7Days.length} ngày ghi lại</p>
        `;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmatePremium = new MindMatePremiumFeatures();
});
