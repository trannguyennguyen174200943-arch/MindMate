// MindMate Gen Z Features
class MindMateGenZFeatures {
    constructor() {
        this.initMoodVlogging();
        this.initChallengeSystem();
        this.initStorySharing();
        this.initMoodPlaylist();
        this.initTrendingTopics();
        this.initFriendsChallenge();
        this.initMemeTherapy();
        this.initAchievementBadges();
    }

    initMoodVlogging() {
        const widget = document.createElement('div');
        widget.id = 'vlog-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-video"></i> Mood Vlogging</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>🎥 Ghi lại tâm trạng 60 giây</h4>
                <button onclick="window.mindmateGenZ.startVlog()" style="width: 100%; padding: 15px; margin-bottom: 10px; background: linear-gradient(135deg, #ef4444 0%, #f87171 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px;">🔴 REC - Bắt đầu quay</button>
                <div id="vlog-list" style="margin-top: 1rem;"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadVlogs();
    }

    startVlog() {
        const vlog = {
            date: new Date().toLocaleDateString('vi-VN'),
            mood: '😐',
            duration: '45s'
        };
        let vlogs = JSON.parse(localStorage.getItem('moodVlogs') || '[]');
        vlogs.unshift(vlog);
        localStorage.setItem('moodVlogs', JSON.stringify(vlogs));
        showNotification('✅ Vlog đã lưu!', 'success');
        this.loadVlogs();
    }

    loadVlogs() {
        let vlogs = JSON.parse(localStorage.getItem('moodVlogs') || '[]');
        let html = '';
        vlogs.slice(0, 5).forEach(v => {
            html += `<div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; margin-bottom: 0.5rem;">
                <div style="display: flex; justify-content: space-between;">
                    <span>${v.mood} ${v.date}</span>
                    <span style="color: #64748b;">${v.duration}</span>
                </div>
            </div>`;
        });
        document.getElementById('vlog-list').innerHTML = html || '<p style="color: #94a3b8;">Chưa có vlog nào</p>';
    }

    initChallengeSystem() {
        const widget = document.createElement('div');
        widget.id = 'challenge-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-trophy"></i> Thử thách hàng ngày</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>🎯 Thử thách hôm nay</h4>
                <div style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); padding: 1rem; border-radius: 8px; margin-bottom: 1rem; color: white;">
                    <p style="margin: 0; font-size: 18px;"><strong>Nói lời tích cực với chính mình</strong></p>
                    <p style="margin: 0.5rem 0 0; opacity: 0.9;">⏰ 5 phút | 💪 Dễ</p>
                </div>
                <button onclick="window.mindmateGenZ.completeChallenge('daily')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: #10b981; color: white; border: none; border-radius: 8px; cursor: pointer;">✅ Hoàn thành</button>
                <button onclick="window.mindmateGenZ.skipChallenge()" style="width: 100%; padding: 10px; background: #94a3b8; color: white; border: none; border-radius: 8px; cursor: pointer;">⏭️ Bỏ qua</button>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
                    <p style="color: #7c3aed; margin: 0; font-weight: bold;">🔥 Streak: 7 ngày</p>
                    <p style="color: #64748b; margin: 0.5rem 0 0;">Tiếp tục giữ streak!</p>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    completeChallenge(type) {
        showNotification('🎉 Chúc mừng! Bạn hoàn thành thử thách!', 'success');
    }

    skipChallenge() {
        showNotification('⏭️ Thử thách mới sẽ được gợi ý vào ngày mai', 'info');
    }

    initStorySharing() {
        const widget = document.createElement('div');
        widget.id = 'story-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-images"></i> Chia sẻ câu chuyện</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>📸 Chia sẻ câu chuyện 24 giờ</h4>
                <textarea id="story-text" placeholder="Kể câu chuyện của bạn..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 100px; margin-bottom: 10px; resize: none;"></textarea>
                <select id="story-mood" style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px;">
                    <option>😐 Tâm trạng?</option>
                    <option>😢 Buồn</option>
                    <option>😟 Lo lắng</option>
                    <option>😐 Bình thường</option>
                    <option>🙂 Tốt</option>
                    <option>😄 Rất vui</option>
                </select>
                <button onclick="window.mindmateGenZ.postStory()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📤 Chia sẻ câu chuyện</button>
                <div id="story-feed" style="margin-top: 1rem;"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadStories();
    }

    postStory() {
        const text = document.getElementById('story-text').value;
        const mood = document.getElementById('story-mood').value;
        if (!text) {
            showNotification('⚠️ Vui lòng viết câu chuyện', 'warning');
            return;
        }
        let stories = JSON.parse(localStorage.getItem('stories') || '[]');
        stories.unshift({
            text: text,
            mood: mood,
            date: new Date().toLocaleString('vi-VN'),
            likes: 0
        });
        localStorage.setItem('stories', JSON.stringify(stories));
        showNotification('✅ Câu chuyện đã chia sẻ!', 'success');
        document.getElementById('story-text').value = '';
        this.loadStories();
    }

    loadStories() {
        let stories = JSON.parse(localStorage.getItem('stories') || '[]');
        let html = '';
        stories.slice(0, 3).forEach((s, i) => {
            html += `<div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                    <span>${s.mood}</span>
                    <span style="color: #94a3b8; font-size: 12px;">${s.date}</span>
                </div>
                <p style="color: #1e293b; margin: 0 0 0.5rem; line-height: 1.5;">${s.text.substring(0, 100)}...</p>
                <button onclick="this.style.display='none'" style="padding: 5px 10px; background: #ec4899; color: white; border: none; border-radius: 4px; cursor: pointer;">❤️ ${s.likes}</button>
            </div>`;
        });
        document.getElementById('story-feed').innerHTML = html || '<p style="color: #94a3b8;">Chưa có câu chuyện nào</p>';
    }

    initMoodPlaylist() {
        const widget = document.createElement('div');
        widget.id = 'playlist-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-compact-disc"></i> Mood Playlist</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>🎵 Playlist theo tâm trạng</h4>
                <button onclick="window.mindmateGenZ.playPlaylist('sad')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">💔 Buồn - Lo-fi Beats</button>
                <button onclick="window.mindmateGenZ.playPlaylist('focus')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📚 Tập trung - Ambient</button>
                <button onclick="window.mindmateGenZ.playPlaylist('party')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🎉 Vui - Upbeat Pop</button>
                <button onclick="window.mindmateGenZ.playPlaylist('sleep')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">😴 Ngủ - Sleep Music</button>
                <button onclick="window.mindmateGenZ.playPlaylist('chill')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">☀️ Chill - Indie Vibes</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    playPlaylist(type) {
        const names = { sad: '💔 Buồn', focus: '📚 Tập trung', party: '🎉 Vui', sleep: '😴 Ngủ', chill: '☀️ Chill' };
        showNotification(`🎵 Đang phát: ${names[type]}`, 'success');
    }

    initTrendingTopics() {
        const widget = document.createElement('div');
        widget.id = 'trending-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-fire"></i> Trending Mood</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>🔥 Chủ đề nóng hôm nay</h4>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem;">
                    <p style="color: #7c3aed; margin: 0; font-weight: bold;">#SelfCareSunday</p>
                    <p style="color: #64748b; margin: 0.5rem 0 0;">12.5K posts • 🔝 #1 trending</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem;">
                    <p style="color: #7c3aed; margin: 0; font-weight: bold;">#MentalHealthMatters</p>
                    <p style="color: #64748b; margin: 0.5rem 0 0;">8.2K posts • 🔝 #2 trending</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem;">
                    <p style="color: #7c3aed; margin: 0; font-weight: bold;">#AnxietyLife</p>
                    <p style="color: #64748b; margin: 0.5rem 0 0;">5.7K posts • 🔝 #3 trending</p>
                </div>
                <button onclick="window.mindmateGenZ.viewTrend()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👀 Xem thêm</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    viewTrend() {
        showNotification('🔥 Đang load trending topics...', 'success');
    }

    initFriendsChallenge() {
        const widget = document.createElement('div');
        widget.id = 'friends-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-users"></i> Thử thách bạn bè</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>👥 Thử thách vô danh</h4>
                <p style="color: #64748b; margin-bottom: 1rem;">Thách bạn bè hoàn thành thử thách mà không để lộ danh tính</p>
                <button onclick="window.mindmateGenZ.sendChallenge('meditation')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 Thiền 5 phút</button>
                <button onclick="window.mindmateGenZ.sendChallenge('exercise')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🏃 Tập thể dục</button>
                <button onclick="window.mindmateGenZ.sendChallenge('gratitude')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🙏 Tạ ơn 3 người</button>
                <button onclick="window.mindmateGenZ.sendChallenge('journaling')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📔 Viết nhật ký</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    sendChallenge(type) {
        showNotification('📤 Thử thách đã được gửi!', 'success');
    }

    initMemeTherapy() {
        const widget = document.createElement('div');
        widget.id = 'meme-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-grin-tears"></i> Meme Therapy</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>😂 Cười một chút</h4>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; text-align: center;">
                    <p style="font-size: 48px; margin: 0;">😴😴😴</p>
                    <p style="color: #64748b; margin: 0.5rem 0 0;">Khi bạn không thể ngủ vì lo âu</p>
                </div>
                <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                    <button onclick="this.style.background='#ec4899'" style="flex: 1; padding: 10px; background: #94a3b8; color: white; border: none; border-radius: 8px; cursor: pointer;">❤️ Thích</button>
                    <button style="flex: 1; padding: 10px; background: #94a3b8; color: white; border: none; border-radius: 8px; cursor: pointer;">😂 Haha</button>
                    <button style="flex: 1; padding: 10px; background: #94a3b8; color: white; border: none; border-radius: 8px; cursor: pointer;">😭 Huy hoài</button>
                </div>
                <button onclick="window.mindmateGenZ.nextMeme()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👉 Meme tiếp theo</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    nextMeme() {
        showNotification('😂 Đang load meme mới...', 'success');
    }

    initAchievementBadges() {
        const widget = document.createElement('div');
        widget.id = 'badges-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-medal"></i> Huy hiệu thành tựu</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>🏆 Huy hiệu của bạn</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); padding: 1rem; border-radius: 8px; text-align: center; color: white;">
                        <p style="font-size: 32px; margin: 0;">🌟</p>
                        <p style="margin: 0.5rem 0 0;">Khởi đầu</p>
                    </div>
                    <div style="background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); padding: 1rem; border-radius: 8px; text-align: center; color: white;">
                        <p style="font-size: 32px; margin: 0;">💪</p>
                        <p style="margin: 0.5rem 0 0;">7 ngày liên tiếp</p>
                    </div>
                    <div style="background: #e5e7eb; padding: 1rem; border-radius: 8px; text-align: center; color: #6b7280;">
                        <p style="font-size: 32px; margin: 0;">🎖️</p>
                        <p style="margin: 0.5rem 0 0;">30 ngày (khóa)</p>
                    </div>
                    <div style="background: #e5e7eb; padding: 1rem; border-radius: 8px; text-align: center; color: #6b7280;">
                        <p style="font-size: 32px; margin: 0;">👑</p>
                        <p style="margin: 0.5rem 0 0;">Master (khóa)</p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateGenZ = new MindMateGenZFeatures();
});
