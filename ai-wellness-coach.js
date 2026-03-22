// MindMate AI Wellness Coach - Personal Health Guide
class MindMateAIWellnessCoach {
    constructor() {
        this.initCoachWidget();
        this.initPersonalizedPlan();
        this.initGoalTracking();
        this.initDailyCoachingTips();
        this.initProgressGamification();
    }

    initCoachWidget() {
        const widget = document.createElement('div');
        widget.id = 'coach-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: white;">
                <h3><i class="fas fa-user-tie"></i> Huấn luyện viên Wellness</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 550px; overflow-y: auto;">
                <div style="background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: white; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; text-align: center;">
                    <p style="margin: 0; font-size: 24px;">🏆</p>
                    <h4 style="margin: 0.5rem 0 0;">Chào ${this.getUsername()}</h4>
                    <p style="margin: 0.5rem 0 0; opacity: 0.9;">Đây là hướng dẫn cá nhân cho bạn hôm nay</p>
                </div>
                <div id="coach-message" style="background: #f8fafc; padding: 1rem; border-radius: 8px; border-left: 4px solid #f59e0b; margin-bottom: 1rem;">
                    <p style="color: #1e293b; margin: 0; line-height: 1.6;" id="coach-text">Đang tải lời khuyên...</p>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1rem;">
                    <button onclick="window.mindmateCoach.startDailyChallenge()" style="padding: 10px; background: linear-gradient(135deg, #10b981 0%, #34d399 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 12px;">🎯 Thử thách hôm nay</button>
                    <button onclick="window.mindmateCoach.viewMealPlan()" style="padding: 10px; background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 12px;">🍎 Kế hoạch ăn</button>
                    <button onclick="window.mindmateCoach.viewWorkout()" style="padding: 10px; background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 12px;">💪 Tập luyện</button>
                    <button onclick="window.mindmateCoach.askCoach()" style="padding: 10px; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 12px;">💬 Chat</button>
                </div>
                <div id="coach-progress" style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <h4 style="color: #7c3aed; margin-top: 0;">📊 Tiến độ tuần này</h4>
                    <div style="margin-bottom: 0.5rem;">
                        <p style="color: #64748b; margin: 0 0 0.25rem; font-size: 12px;">Meditation (3 ngày)</p>
                        <div style="background: white; height: 6px; border-radius: 3px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #8b5cf6 0%, #a78bfa 100%); height: 100%; width: 60%;"></div>
                        </div>
                    </div>
                    <div style="margin-bottom: 0.5rem;">
                        <p style="color: #64748b; margin: 0 0 0.25rem; font-size: 12px;">Exercise (4 ngày)</p>
                        <div style="background: white; height: 6px; border-radius: 3px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #ec4899 0%, #f43f5e 100%); height: 100%; width: 80%;"></div>
                        </div>
                    </div>
                    <div>
                        <p style="color: #64748b; margin: 0 0 0.25rem; font-size: 12px;">Sleep (6 ngày)</p>
                        <div style="background: white; height: 6px; border-radius: 3px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #06b6d4 0%, #0891b2 100%); height: 100%; width: 85%;"></div>
                        </div>
                    </div>
                </div>
                <button onclick="window.mindmateCoach.unlockFullCoach()" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">🔓 Mở khóa Coach Premium (99K/tháng)</button>
            </div>
        `;
        document.body.appendChild(widget);
        this.generateDailyCoachingMessage();
    }

    getUsername() {
        try {
            const session = JSON.parse(localStorage.getItem('mindmateSession') || '{}');
            return session.name || 'Bạn';
        } catch {
            return 'Bạn';
        }
    }

    generateDailyCoachingMessage() {
        const messages = [
            '🌅 Hôm nay hãy bắt đầu với 5 phút thiền để đặt nền tảng tích cực cho ngày của bạn.',
            '💪 Hôm nay là ngày hoàn hảo để tập thể dục 30 phút! Bạn sẽ cảm thấy tuyệt vời sau đó.',
            '🧠 Hôm nay hãy thử CBT để xác định và thay đổi suy nghĩ tiêu cực thành suy nghĩ tích cực.',
            '😴 Hôm nay hãy ngủ sớm 30 phút. Giấc ngủ tốt hơn = tâm trạng tốt hơn.',
            '🤝 Hôm nay hãy kết nối với bạn bè. Tương tác xã hội tốt cho sức khỏe tâm thần của bạn.',
            '📝 Hôm nay hãy viết nhật ký về 3 điều tốt đã xảy ra. Tạo lập tư duy cảm ơn.',
            '🍎 Hôm nay hãy uống 8 cốc nước. Nước đủ giúp cải thiện sự tập trung và tâm trạng.',
            '🚶 Hôm nay hãy đi bộ 15 phút ngoài trời. Ánh nắng và chuyển động sẽ giúp làm sáng khoáng tâm trạng.'
        ];
        
        const today = new Date().getDate();
        const message = messages[today % messages.length];
        document.getElementById('coach-text').textContent = message;
    }

    startDailyChallenge() {
        showNotification('🎯 Thử thách hôm nay: Thiền 10 phút - Bạn làm được!', 'success');
    }

    viewMealPlan() {
        showNotification('🍎 Kế hoạch ăn hôm nay: Trái cây, rau xanh, protein lành mạnh', 'info');
    }

    viewWorkout() {
        showNotification('💪 Tập hôm nay: 20 phút cardio + 10 phút yoga', 'info');
    }

    askCoach() {
        const question = prompt('🤔 Hỏi huấn luyện viên của bạn:');
        if (question) {
            showNotification('✅ Cảm ơn câu hỏi! Phản hồi đang được xử lý...', 'success');
        }
    }

    unlockFullCoach() {
        showNotification('🔓 Mở khóa toàn bộ tính năng Coach với Premium!', 'warning');
    }

    initPersonalizedPlan() {
        const plan = {
            week: 1,
            goals: [
                { name: 'Meditation', target: 5, current: 3, unit: 'days' },
                { name: 'Exercise', target: 4, current: 2, unit: 'days' },
                { name: 'Sleep 8h+', target: 6, current: 4, unit: 'days' }
            ],
            nextMilestone: '7 ngày liên tiếp'
        };
        localStorage.setItem('personalizedPlan', JSON.stringify(plan));
    }

    initGoalTracking() {
        const goals = [
            { id: 1, name: 'Giảm lo âu 50%', progress: 35, deadline: '2026-04-19' },
            { id: 2, name: 'Ngủ 8 giờ mỗi đêm', progress: 60, deadline: '2026-03-26' },
            { id: 3, name: 'Tập thể dục 4x/tuần', progress: 75, deadline: '2026-04-02' }
        ];
        localStorage.setItem('coachGoals', JSON.stringify(goals));
    }

    initDailyCoachingTips() {
        const tips = [
            '🌞 Tiếp xúc ánh nắng sáng sớm giúp điều chỉnh chu kỳ ngủ tự nhiên của bạn.',
            '🍵 Trà xanh chứa L-theanine, một chất lặng đặc biệt giúp giảm căng thẳng.',
            '🎵 Nghe nhạc yêu thích trong 20 phút có thể tăng tâm trạng 30%.',
            '🚶 Đi bộ 30 phút mỗi ngày tương đương với dùng thuốc chống trầm cảm.',
            '🤗 Ôm người khác giải phóng oxytocin, "hooc-môn yêu thương" tự nhiên.'
        ];
        
        const today = new Date().getDate();
        localStorage.setItem('coachTip', tips[today % tips.length]);
    }

    initProgressGamification() {
        const levels = [
            { level: 1, name: 'Starter', xp: 0, icon: '🌱' },
            { level: 2, name: 'Rising', xp: 100, icon: '🌿' },
            { level: 3, name: 'Blooming', xp: 300, icon: '🌸' },
            { level: 4, name: 'Flourishing', xp: 600, icon: '🌺' },
            { level: 5, name: 'Mastery', xp: 1000, icon: '🌟' }
        ];
        
        let currentXP = parseInt(localStorage.getItem('coachXP') || '0');
        let currentLevel = 1;
        
        levels.forEach(l => {
            if (currentXP >= l.xp) currentLevel = l.level;
        });
        
        localStorage.setItem('coachLevel', currentLevel);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    window.mindmateCoach = new MindMateAIWellnessCoach();
});
