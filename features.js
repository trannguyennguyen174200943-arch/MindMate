// MindMate Core Features
class MindMateFeatures {
    constructor() {
        this.initMoodTracker();
        this.initDailyExercises();
        this.initSOS();
        this.initCommunity();
        this.initAchievements();
    }

    initMoodTracker() {
        const widget = document.createElement('div');
        widget.id = 'mood-tracker-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-smile"></i> Theo dõi Tâm trạng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>Tâm trạng của bạn hôm nay?</h4>
                <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-bottom: 1.5rem;">
                    <button onclick="window.mindmateFeatures.recordMood(1)" style="font-size: 2rem; background: none; border: none; cursor: pointer;">😢</button>
                    <button onclick="window.mindmateFeatures.recordMood(2)" style="font-size: 2rem; background: none; border: none; cursor: pointer;">😟</button>
                    <button onclick="window.mindmateFeatures.recordMood(3)" style="font-size: 2rem; background: none; border: none; cursor: pointer;">😐</button>
                    <button onclick="window.mindmateFeatures.recordMood(4)" style="font-size: 2rem; background: none; border: none; cursor: pointer;">🙂</button>
                    <button onclick="window.mindmateFeatures.recordMood(5)" style="font-size: 2rem; background: none; border: none; cursor: pointer;">😄</button>
                </div>
                <div id="mood-stats" style="background: #f8fafc; padding: 1rem; border-radius: 8px;"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadMoodStats();
    }

    recordMood(level) {
        const moodEntry = {
            level,
            timestamp: new Date(),
            emoji: ['😢', '😟', '😐', '🙂', '😄'][level - 1]
        };
        
        const history = JSON.parse(localStorage.getItem('moodHistory')) || [];
        history.push(moodEntry);
        localStorage.setItem('moodHistory', JSON.stringify(history));
        
        showNotification(`✅ Đã ghi lại tâm trạng: ${moodEntry.emoji}`, 'success');
        this.loadMoodStats();
    }

    loadMoodStats() {
        const history = JSON.parse(localStorage.getItem('moodHistory')) || [];
        const today = history.filter(m => new Date(m.timestamp).toDateString() === new Date().toDateString());
        
        const avgMood = today.length > 0 ? (today.reduce((sum, m) => sum + m.level, 0) / today.length).toFixed(1) : 'N/A';
        
        document.getElementById('mood-stats').innerHTML = `
            <p><strong>Hôm nay:</strong> ${today.length} lần ghi lại</p>
            <p><strong>Tâm trạng trung bình:</strong> ${avgMood}/5</p>
            <p><strong>Tổng cộng:</strong> ${history.length} lần ghi lại</p>
        `;
    }

    initDailyExercises() {
        const widget = document.createElement('div');
        widget.id = 'daily-exercises-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-dumbbell"></i> Bài tập hàng ngày</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" id="exercise-content"></div>
        `;
        document.body.appendChild(widget);
        this.loadDailyExercise();
    }

    loadDailyExercise() {
        const exercises = [
            { title: '📝 Viết nhật ký biết ơn', desc: 'Viết 3 điều bạn biết ơn hôm nay' },
            { title: '🧘 Thiền 5 phút', desc: 'Ngồi yên tĩnh và tập trung vào hơi thở' },
            { title: '🚶 Đi bộ nhẹ', desc: 'Đi bộ quanh khu vực trong 10 phút' },
            { title: '💭 Suy nghĩ tích cực', desc: 'Nói 3 điều tích cực về bản thân' },
            { title: '📞 Gọi cho ai đó', desc: 'Kết nối với người bạn yêu thương' },
            { title: '🎨 Hoạt động sáng tạo', desc: 'Vẽ, viết hoặc tạo cái gì đó' }
        ];
        
        const exercise = exercises[Math.floor(Math.random() * exercises.length)];
        document.getElementById('exercise-content').innerHTML = `
            <h4>${exercise.title}</h4>
            <p>${exercise.desc}</p>
            <button onclick="window.mindmateFeatures.completeExercise()" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">✅ Hoàn thành</button>
        `;
    }

    completeExercise() {
        showNotification('🎉 Tuyệt vời! Bạn hoàn thành bài tập!', 'success');
    }

    initSOS() {
        const widget = document.createElement('div');
        widget.id = 'sos-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #ef4444 0%, #f97316 100%);">
                <h3><i class="fas fa-exclamation-triangle"></i> S.O.S - Khẩn cấp</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <p style="color: #ef4444; font-weight: 600; margin-bottom: 1rem;">⚠️ Bạn không cô đơn. Liên hệ ngay:</p>
                <div style="background: #fecaca; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <p style="margin: 0; font-weight: 600; color: #991b1b;">📞 Tổng đài 111</p>
                    <p style="margin: 0; color: #b91c1c;">Hỗ trợ khẩn cấp 24/7</p>
                </div>
                <div style="background: #fecaca; padding: 1rem; border-radius: 8px;">
                    <p style="margin: 0; font-weight: 600; color: #991b1b;">📞 Tổng đài 1122</p>
                    <p style="margin: 0; color: #b91c1c;">Hỗ trợ sức khỏe tâm thần</p>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    initCommunity() {
        const widget = document.createElement('div');
        widget.id = 'community-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-users"></i> Cộng đồng ẩn danh</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <textarea id="community-post" placeholder="Chia sẻ câu chuyện của bạn (ẩn danh)..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 80px; margin-bottom: 10px; resize: none;"></textarea>
                <button onclick="window.mindmateFeatures.postToForum()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; margin-bottom: 1rem;">📤 Đăng bài</button>
                <div id="forum-posts" style="max-height: 300px; overflow-y: auto;"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadCommunityPosts();
    }

    postToForum() {
        const post = document.getElementById('community-post').value;
        if (!post) return;

        const posts = JSON.parse(localStorage.getItem('communityPosts')) || [];
        posts.push({
            content: post,
            timestamp: new Date(),
            likes: 0
        });
        localStorage.setItem('communityPosts', JSON.stringify(posts));
        document.getElementById('community-post').value = '';
        this.loadCommunityPosts();
        showNotification('✅ Bài đăng đã chia sẻ!', 'success');
    }

    loadCommunityPosts() {
        const posts = JSON.parse(localStorage.getItem('communityPosts')) || [];
        const postsDiv = document.getElementById('forum-posts');
        postsDiv.innerHTML = '';
        posts.reverse().forEach((post, idx) => {
            const postEl = document.createElement('div');
            postEl.style.cssText = 'background: #f8fafc; padding: 10px; border-radius: 8px; margin-bottom: 10px;';
            postEl.innerHTML = `
                <p style="margin: 0 0 10px; color: #1e293b;">${post.content}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; color: #64748b;">
                    <span>${new Date(post.timestamp).toLocaleDateString()}</span>
                    <button onclick="this.textContent = '❤️ ' + (parseInt(this.textContent) + 1)" style="background: none; border: none; cursor: pointer;">👍 ${post.likes}</button>
                </div>
            `;
            postsDiv.appendChild(postEl);
        });
    }

    initAchievements() {
        const widget = document.createElement('div');
        widget.id = 'achievements-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-trophy"></i> Thành tích</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" id="achievements-list"></div>
        `;
        document.body.appendChild(widget);
        this.loadAchievements();
    }

    loadAchievements() {
        const achievements = [
            { name: '🌟 Người khởi đầu', desc: 'Đăng nhập lần đầu' },
            { name: '💪 Người kiên cường', desc: 'Ghi lại tâm trạng 7 ngày liên tiếp' },
            { name: '🧘 Người yên tĩnh', desc: 'Hoàn thành 10 bài thiền' },
            { name: '📝 Người ghi chép', desc: 'Viết 20 mục nhật ký' },
            { name: '💬 Người chia sẻ', desc: 'Đăng bài trên cộng đồng' }
        ];

        const achievementsDiv = document.getElementById('achievements-list');
        achievementsDiv.innerHTML = '';
        achievements.forEach(ach => {
            const achEl = document.createElement('div');
            achEl.style.cssText = 'background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%); padding: 12px; border-radius: 8px; margin-bottom: 10px; text-align: center;';
            achEl.innerHTML = `
                <h5 style="margin: 0; color: #92400e;">${ach.name}</h5>
                <p style="margin: 5px 0 0; font-size: 0.85rem; color: #b45309;">${ach.desc}</p>
            `;
            achievementsDiv.appendChild(achEl);
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateFeatures = new MindMateFeatures();
});
