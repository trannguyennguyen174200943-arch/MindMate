// MindMate Social Hub & Reward System
class MindMateSocialHub {
    constructor() {
        this.initSocialHub();
        this.initRewardSystem();
        this.initFriendConnect();
        this.initLeaderboard();
        this.initCommunityEvents();
    }

    initSocialHub() {
        const widget = document.createElement('div');
        widget.id = 'social-hub-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white;">
                <h3><i class="fas fa-share-alt"></i> Hub Cộng đồng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 550px; overflow-y: auto;">
                <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                    <button onclick="window.mindmateSocial.showTab('feed')" class="social-tab" style="flex: 1; padding: 10px; background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white; border: none; border-radius: 6px; cursor: pointer;">📰 Feed</button>
                    <button onclick="window.mindmateSocial.showTab('friends')" class="social-tab" style="flex: 1; padding: 10px; background: #e2e8f0; color: #1e293b; border: none; border-radius: 6px; cursor: pointer;">👥 Bạn</button>
                    <button onclick="window.mindmateSocial.showTab('rewards')" class="social-tab" style="flex: 1; padding: 10px; background: #e2e8f0; color: #1e293b; border: none; border-radius: 6px; cursor: pointer;">🎁 Quà</button>
                </div>
                <div id="social-content"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.showTab('feed');
    }

    showTab(tab) {
        const content = document.getElementById('social-content');
        
        if (tab === 'feed') {
            content.innerHTML = `
                <h4 style="color: #ec4899; margin-top: 0;">📰 Bản tin cộng đồng</h4>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.75rem; border-left: 4px solid #ec4899;">
                    <p style="color: #1e293b; margin: 0; font-weight: bold;">⭐ Người dùng mới đã gia nhập!</p>
                    <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">Hôm nay có 234 người dùng mới gia nhập MindMate 🎉</p>
                </div>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.75rem; border-left: 4px solid #10b981;">
                    <p style="color: #1e293b; margin: 0; font-weight: bold;">🏆 Thành tích cộng đồng</p>
                    <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">Cộng đồng đã thiền tổng cộng 50,000 giờ! 🧘</p>
                </div>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.75rem; border-left: 4px solid #f59e0b;">
                    <p style="color: #1e293b; margin: 0; font-weight: bold;">💬 Câu chuyện cảm hứng</p>
                    <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">"Tôi đã giảm lo âu 60% sau 8 tuần sử dụng MindMate" - @AnonymousUser</p>
                </div>
                <button onclick="window.mindmateSocial.shareStory()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📝 Chia sẻ câu chuyện của tôi</button>
            `;
        } else if (tab === 'friends') {
            content.innerHTML = `
                <h4 style="color: #06b6d4; margin-top: 0;">👥 Kết nối bạn bè</h4>
                <input type="text" placeholder="Tìm bạn..." style="width: 100%; padding: 8px; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 1rem;">
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <p style="color: #1e293b; margin: 0; font-weight: bold;">👤 Wellness Buddy</p>
                            <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">🔥 Streak: 21 ngày</p>
                        </div>
                        <button style="padding: 5px 10px; background: #10b981; color: white; border: none; border-radius: 4px; cursor: pointer;">✓ Bạn</button>
                    </div>
                </div>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <p style="color: #1e293b; margin: 0; font-weight: bold;">👤 MindfulOne</p>
                            <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">📊 12.5h Meditation</p>
                        </div>
                        <button onclick="window.mindmateSocial.addFriend()" style="padding: 5px 10px; background: #ec4899; color: white; border: none; border-radius: 4px; cursor: pointer;">+ Thêm</button>
                    </div>
                </div>
                <button onclick="window.mindmateSocial.discoverFriends()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🔍 Khám phá bạn mới</button>
            `;
        } else if (tab === 'rewards') {
            content.innerHTML = `
                <h4 style="color: #f59e0b; margin-top: 0;">🎁 Hệ thống phần thưởng</h4>
                <div style="background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: white; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; text-align: center;">
                    <p style="margin: 0; font-size: 12px; opacity: 0.9;">MindMate Points</p>
                    <p style="margin: 0.5rem 0 0; font-size: 32px; font-weight: bold;">2,450</p>
                </div>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.5rem;">
                    <p style="color: #1e293b; margin: 0; font-weight: bold;">🎁 7 Day Streak</p>
                    <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">+100 Points • Hoàn thành!</p>
                </div>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.5rem;">
                    <p style="color: #1e293b; margin: 0; font-weight: bold;">💬 Tham gia cộng đồng</p>
                    <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">+50 Points • Mỗi ngày</p>
                </div>
                <div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 1rem;">
                    <p style="color: #1e293b; margin: 0; font-weight: bold;">🎯 Hoàn thành thử thách</p>
                    <p style="color: #64748b; margin: 0.25rem 0 0; font-size: 12px;">+200 Points • Mỗi thử thách</p>
                </div>
                <h5 style="color: #7c3aed;">Đổi điểm</h5>
                <button onclick="window.mindmateSocial.redeemReward('premium')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer; margin-bottom: 0.5rem;">🔓 Premium 1 tháng (2000 pts)</button>
                <button onclick="window.mindmateSocial.redeemReward('meditation')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 Course Thiền (500 pts)</button>
            `;
        }
    }

    initRewardSystem() {
        const rewards = [
            { id: 'daily-checkin', name: 'Daily Check-in', points: 10, claimed: true },
            { id: 'week-streak', name: '7 Day Streak', points: 100, claimed: true },
            { id: 'first-journal', name: 'First Journal Entry', points: 50, claimed: false },
            { id: 'community-post', name: 'Community Helper', points: 75, claimed: false }
        ];
        localStorage.setItem('mindmateRewards', JSON.stringify(rewards));
    }

    initFriendConnect() {
        const friends = [
            { id: 1, name: 'Wellness Buddy', streak: 21, meditation: 8.5, status: 'friend' },
            { id: 2, name: 'MindfulOne', streak: 15, meditation: 12.5, status: 'requested' }
        ];
        localStorage.setItem('mindmateFriends', JSON.stringify(friends));
    }

    initLeaderboard() {
        const leaderboard = [
            { rank: 1, name: 'MeditationMaster', points: 9850, streak: 45 },
            { rank: 2, name: 'ZenThink', points: 8750, streak: 38 },
            { rank: 3, name: 'CalmMind', points: 7920, streak: 32 },
            { rank: 4, name: 'PeaceSeeker', points: 6850, streak: 28 }
        ];
        localStorage.setItem('mindmateLeaderboard', JSON.stringify(leaderboard));
    }

    initCommunityEvents() {
        const events = [
            { id: 1, name: 'Meditation Marathon', date: '2026-03-26', participants: 1234, icon: '🧘' },
            { id: 2, name: 'Self-Care Sunday', date: '2026-03-23', participants: 856, icon: '🛁' },
            { id: 3, name: 'Gratitude Challenge', date: '2026-03-30', participants: 2341, icon: '🙏' }
        ];
        localStorage.setItem('mindmateEvents', JSON.stringify(events));
    }

    shareStory() {
        showNotification('📝 Cảm ơn bạn đã chia sẻ câu chuyện! +50 Points', 'success');
    }

    addFriend() {
        showNotification('✅ Yêu cầu kết bạn đã gửi!', 'success');
    }

    discoverFriends() {
        showNotification('🔍 Đang tải bạn mới...', 'info');
    }

    redeemReward(type) {
        const names = { premium: 'Premium 1 tháng', meditation: 'Course Thiền' };
        showNotification(`✅ Bạn đã nhận ${names[type]}!`, 'success');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    window.mindmateSocial = new MindMateSocialHub();
});
