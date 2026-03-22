// MindMate Featured Stories & Events Widget
class MindMateFeaturedStories {
    constructor() {
        this.initStoriesWidget();
        this.initEventsWidget();
        this.initCommunityStats();
    }

    initStoriesWidget() {
        const widget = document.createElement('div');
        widget.id = 'featured-stories-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white;">
                <h3><i class="fas fa-book"></i> Câu Chuyện Nổi Bật</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 500px; overflow-y: auto;">
                <div id="featured-stories-list"></div>
                <button onclick="window.mindmateFeatured?.shareOwnStory()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white; border: none; border-radius: 8px; cursor: pointer; margin-top: 1rem;">📝 Chia sẻ câu chuyện của bạn</button>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadFeaturedStories();
    }

    loadFeaturedStories() {
        const stories = [
            {
                author: 'Linh Anh',
                avatar: '👩',
                time: '2 tuần trước',
                content: 'MindMate đã giúp tôi giảm lo âu từ 8/10 xuống 3/10 chỉ trong 4 tuần. Tôi chưa bao giờ nghĩ rằng thiền có thể hiệu quả như vậy!',
                likes: 234,
                comments: 18,
                category: 'Giảm Lo Âu'
            },
            {
                author: 'Minh Khoa',
                avatar: '👨',
                time: '1 tuần trước',
                content: 'Công việc rất căng thẳng, nhưng các bài tập hàng ngày trong MindMate giúp tôi bình tĩnh lại. Cảm ơn MindMate!',
                likes: 156,
                comments: 12,
                category: 'Quản Lý Stress'
            },
            {
                author: 'Hương Giang',
                avatar: '👩',
                time: '3 ngày trước',
                content: 'Tôi rất sợ hãi trước đây, nhưng nhờ vào chatbot AI và các bài tập grounding, tôi đã vượt qua những cơn hoảng sợ.',
                likes: 512,
                comments: 45,
                category: 'Vượt Qua Sợ Hãi'
            },
            {
                author: 'Đạo Phạm',
                avatar: '👨',
                time: '2 ngày trước',
                content: 'Streak 30 ngày liên tiếp! Tôi thật sự cảm thấy khác biệt trong tâm trạng và năng lượng. Cảm ơn tất cả mọi người!',
                likes: 345,
                comments: 28,
                category: 'Thành Tích'
            }
        ];

        let html = '';
        stories.forEach((story, i) => {
            html += `
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #ec4899;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
                        <div style="display: flex; gap: 0.75rem;">
                            <div style="font-size: 32px;">${story.avatar}</div>
                            <div>
                                <p style="margin: 0; font-weight: bold; color: #1e293b;">${story.author}</p>
                                <p style="margin: 0.25rem 0 0; font-size: 0.85rem; color: #94a3b8;">${story.time}</p>
                            </div>
                        </div>
                        <span style="background: #ec4899; color: white; padding: 4px 10px; border-radius: 12px; font-size: 0.75rem; font-weight: bold;">${story.category}</span>
                    </div>
                    <p style="margin: 0 0 0.75rem; color: #475569; line-height: 1.6;">${story.content}</p>
                    <div style="display: flex; gap: 0.5rem;">
                        <button style="padding: 4px 10px; background: #fee2e2; color: #dc2626; border: none; border-radius: 16px; cursor: pointer; font-size: 0.85rem;">❤️ ${story.likes}</button>
                        <button style="padding: 4px 10px; background: #dbeafe; color: #2563eb; border: none; border-radius: 16px; cursor: pointer; font-size: 0.85rem;">💬 ${story.comments}</button>
                    </div>
                </div>
            `;
        });
        
        document.getElementById('featured-stories-list').innerHTML = html;
    }

    shareOwnStory() {
        showNotification('📝 Cảm ơn bạn đã chia sẻ! +50 Points', 'success');
    }

    initEventsWidget() {
        const widget = document.createElement('div');
        widget.id = 'community-events-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white;">
                <h3><i class="fas fa-calendar-check"></i> Sự Kiện Cộng Đồng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 500px; overflow-y: auto;">
                <div id="community-events-list"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadCommunityEvents();
    }

    loadCommunityEvents() {
        const events = [
            {
                name: 'Meditation Marathon',
                emoji: '🧘',
                date: '2026-03-26',
                participants: 1234,
                description: 'Thiền 24 giờ liên tiếp, đồng hành với 1000+ người dùng khác',
                status: 'Sắp diễn ra'
            },
            {
                name: 'Self-Care Sunday',
                emoji: '🛁',
                date: '2026-03-23',
                participants: 856,
                description: 'Ngày chăm sóc tự thân: Massage, Yoga, Spa tại nhà',
                status: 'Đang diễn ra'
            },
            {
                name: 'Gratitude Challenge',
                emoji: '🙏',
                date: '2026-03-30',
                participants: 2341,
                description: '30 ngày viết 3 điều tạ ơn mỗi ngày',
                status: 'Sắp diễn ra'
            },
            {
                name: 'Mental Health Awareness Week',
                emoji: '🧠',
                date: '2026-04-07',
                participants: 5600,
                description: 'Tuần toàn cầu nâng cao nhận thức về sức khỏe tâm thần',
                status: 'Sắp diễn ra'
            }
        ];

        let html = '';
        events.forEach((event) => {
            const statusColor = event.status === 'Đang diễn ra' ? '#10b981' : '#f59e0b';
            const statusBg = event.status === 'Đang diễn ra' ? '#dcfce7' : '#fef3c7';
            
            html += `
                <div style="background: #f0f9ff; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #06b6d4;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
                        <div style="display: flex; gap: 0.75rem;">
                            <p style="font-size: 32px; margin: 0;">${event.emoji}</p>
                            <div>
                                <p style="margin: 0; font-weight: bold; color: #1e293b;">${event.name}</p>
                                <p style="margin: 0.25rem 0 0; font-size: 0.85rem; color: #94a3b8;">📅 ${event.date}</p>
                            </div>
                        </div>
                        <span style="background: ${statusBg}; color: ${statusColor}; padding: 4px 10px; border-radius: 12px; font-size: 0.75rem; font-weight: bold;">${event.status}</span>
                    </div>
                    <p style="margin: 0 0 0.75rem; color: #475569; font-size: 0.9rem;">${event.description}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <p style="margin: 0; color: #64748b; font-size: 0.85rem;">👥 ${event.participants.toLocaleString()} người tham gia</p>
                        <button onclick="window.mindmateFeatured?.joinEvent('${event.name}')" style="padding: 6px 15px; background: #06b6d4; color: white; border: none; border-radius: 16px; cursor: pointer; font-size: 0.85rem; font-weight: bold;">Tham gia</button>
                    </div>
                </div>
            `;
        });
        
        document.getElementById('community-events-list').innerHTML = html;
    }

    joinEvent(eventName) {
        showNotification(`✅ Bạn đã tham gia sự kiện: ${eventName}!`, 'success');
    }

    initCommunityStats() {
        const widget = document.createElement('div');
        widget.id = 'community-stats-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #10b981 0%, #34d399 100%); color: white;">
                <h3><i class="fas fa-chart-pie"></i> Thống Kê Cộng Đồng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
                    <div style="background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white; padding: 1.5rem; border-radius: 8px; text-align: center;">
                        <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Tổng Người Dùng</p>
                        <p style="margin: 0.5rem 0 0; font-size: 2rem; font-weight: bold;">50K+</p>
                    </div>
                    <div style="background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%); color: white; padding: 1.5rem; border-radius: 8px; text-align: center;">
                        <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Thiền Mỗi Ngày</p>
                        <p style="margin: 0.5rem 0 0; font-size: 2rem; font-weight: bold;">15K+</p>
                    </div>
                    <div style="background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: white; padding: 1.5rem; border-radius: 8px; text-align: center;">
                        <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Giờ Thiền Tổng</p>
                        <p style="margin: 0.5rem 0 0; font-size: 2rem; font-weight: bold;">125K+</p>
                    </div>
                    <div style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; padding: 1.5rem; border-radius: 8px; text-align: center;">
                        <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Câu Chuyện Thành Công</p>
                        <p style="margin: 0.5rem 0 0; font-size: 2rem; font-weight: bold;">3.8K+</p>
                    </div>
                </div>
                
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px;">
                    <h4 style="color: #7c3aed; margin-top: 0;">🎯 Mục Tiêu Hàng Tháng</h4>
                    <div style="margin-bottom: 1rem;">
                        <p style="color: #64748b; margin: 0 0 0.5rem; font-size: 0.9rem;">Tăng người dùng hoạt động</p>
                        <div style="background: white; height: 8px; border-radius: 4px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 100%); height: 100%; width: 75%;"></div>
                        </div>
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <p style="color: #64748b; margin: 0 0 0.5rem; font-size: 0.9rem;">Tổng giờ thiền</p>
                        <div style="background: white; height: 8px; border-radius: 4px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #8b5cf6 0%, #a78bfa 100%); height: 100%; width: 82%;"></div>
                        </div>
                    </div>
                    <div>
                        <p style="color: #64748b; margin: 0 0 0.5rem; font-size: 0.9rem;">Câu chuyện thành công</p>
                        <div style="background: white; height: 8px; border-radius: 4px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%); height: 100%; width: 65%;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateFeatured = new MindMateFeaturedStories();
});
