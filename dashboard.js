// MindMate User Dashboard & Profile Management
class MindMateUserDashboard {
    constructor() {
        this.initUserDashboard();
        this.initProfileManager();
        this.initSettingsPanel();
    }

    initUserDashboard() {
        const widget = document.createElement('div');
        widget.id = 'user-dashboard-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); color: white;">
                <h3><i class="fas fa-tachometer-alt"></i> Trang Tổng Quan</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 600px; overflow-y: auto;">
                <div id="dashboard-stats"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.loadDashboardStats();
    }

    loadDashboardStats() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser')) || { username: 'User', points: 0 };
        const userStats = JSON.parse(localStorage.getItem(`stats_${currentUser.username}`)) || {
            streak: 0,
            totalMeditation: 0,
            completedChallenges: 0,
            level: 1,
            badges: []
        };

        const html = `
            <div style="text-align: center; margin-bottom: 1.5rem; padding: 1.5rem; background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); color: white; border-radius: 12px;">
                <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Xin chào, ${currentUser.username}! 👋</p>
                <p style="margin: 1rem 0 0; font-size: 2rem; font-weight: bold;">${currentUser.points || 0} Điểm</p>
                <p style="margin: 0.5rem 0 0; font-size: 0.9rem; opacity: 0.9;">Level ${userStats.level} · ${userStats.streak} Ngày Streak</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; text-align: center;">
                    <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Thiền Hôm Nay</p>
                    <p style="margin: 0.5rem 0 0; font-size: 1.75rem; font-weight: bold; color: #7c3aed;">${userStats.totalMeditation || 0}m</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; text-align: center;">
                    <p style="margin: 0; font-size: 0.9rem; color: #64748b;">Thách Thức Hoàn Thành</p>
                    <p style="margin: 0.5rem 0 0; font-size: 1.75rem; font-weight: bold; color: #f59e0b;">${userStats.completedChallenges || 0}</p>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%); color: white; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
                <h4 style="margin: 0 0 0.75rem; font-size: 1rem;">🏆 Huy Hiệu Đạt Được</h4>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <span style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">🥇 Ngày Đầu Tiên</span>
                    <span style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">🔥 Streak 7 Ngày</span>
                    <span style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">⭐ Huy Chương Cộng Đồng</span>
                </div>
            </div>

            <div style="background: #f8fafc; padding: 1rem; border-radius: 8px;">
                <h4 style="color: #7c3aed; margin: 0 0 0.75rem;">📈 Tiến Độ Level</h4>
                <div style="background: white; height: 10px; border-radius: 5px; overflow: hidden; margin-bottom: 0.5rem;">
                    <div style="background: linear-gradient(90deg, #7c3aed 0%, #a78bfa 100%); height: 100%; width: 65%;"></div>
                </div>
                <p style="margin: 0; font-size: 0.85rem; color: #64748b;">650 / 1000 XP</p>
            </div>
        `;

        document.getElementById('dashboard-stats').innerHTML = html;
    }

    initProfileManager() {
        const widget = document.createElement('div');
        widget.id = 'profile-manager-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white;">
                <h3><i class="fas fa-user-circle"></i> Hồ Sơ Cá Nhân</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">👤</div>
                    <input type="text" placeholder="Tên người dùng" value="${JSON.parse(localStorage.getItem('currentUser') || '{}').username || ''}" style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 0.75rem;">
                    <input type="email" placeholder="Email" value="user@mindmate.com" style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 0.75rem;">
                </div>

                <div style="border-top: 1px solid #e2e8f0; padding-top: 1rem;">
                    <h4 style="color: #7c3aed; margin: 0 0 0.75rem;">ℹ️ Thông Tin Cá Nhân</h4>
                    <div style="display: grid; gap: 0.75rem;">
                        <div>
                            <label style="display: block; font-size: 0.85rem; color: #64748b; margin-bottom: 0.25rem;">Tuổi</label>
                            <input type="number" placeholder="Tuổi" value="25" style="width: 100%; padding: 0.5rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.85rem; color: #64748b; margin-bottom: 0.25rem;">Địa chỉ</label>
                            <input type="text" placeholder="Thành phố" value="Ho Chi Minh City" style="width: 100%; padding: 0.5rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.85rem; color: #64748b; margin-bottom: 0.25rem;">Quan Tâm</label>
                            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                <label><input type="checkbox" checked> Thiền</label>
                                <label><input type="checkbox" checked> Yoga</label>
                                <label><input type="checkbox"> Fitness</label>
                            </div>
                        </div>
                    </div>
                </div>

                <button onclick="window.mindmateDashboard?.saveProfile()" style="width: 100%; padding: 0.75rem; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; border: none; border-radius: 6px; margin-top: 1rem; cursor: pointer; font-weight: bold;">💾 Lưu Hồ Sơ</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    initSettingsPanel() {
        const widget = document.createElement('div');
        widget.id = 'settings-panel-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #64748b 0%, #94a3b8 100%); color: white;">
                <h3><i class="fas fa-cog"></i> Cài Đặt Chung</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div style="display: grid; gap: 1rem;">
                    <div style="padding: 1rem; background: #f8fafc; border-radius: 8px;">
                        <h4 style="color: #64748b; margin: 0 0 0.75rem;">🌍 Ngôn Ngữ & Vùng Miền</h4>
                        <select style="width: 100%; padding: 0.5rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                            <option selected>Tiếng Việt</option>
                            <option>English</option>
                            <option>中文</option>
                            <option>日本語</option>
                        </select>
                    </div>

                    <div style="padding: 1rem; background: #f8fafc; border-radius: 8px;">
                        <h4 style="color: #64748b; margin: 0 0 0.75rem;">🎨 Giao Diện</h4>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                            <button style="padding: 0.75rem; border: 2px solid #7c3aed; border-radius: 6px; background: white; cursor: pointer; font-weight: bold;">☀️ Sáng</button>
                            <button style="padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px; background: white; cursor: pointer;">🌙 Tối</button>
                        </div>
                    </div>

                    <div style="padding: 1rem; background: #f8fafc; border-radius: 8px;">
                        <h4 style="color: #64748b; margin: 0 0 0.75rem;">🔒 Bảo Mật</h4>
                        <button style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px; background: white; cursor: pointer; text-align: left; margin-bottom: 0.5rem;">🔐 Đổi Mật Khẩu</button>
                        <button style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px; background: white; cursor: pointer; text-align: left;">🖥️ Xác Thực 2 Bước</button>
                    </div>

                    <div style="padding: 1rem; background: #fef2f2; border-radius: 8px; border: 1px solid #fee2e2;">
                        <h4 style="color: #dc2626; margin: 0 0 0.75rem;">⚠️ Nguy Hiểm</h4>
                        <button onclick="window.mindmateDashboard?.logout()" style="width: 100%; padding: 0.75rem; background: #ef4444; color: white; border: none; border-radius: 6px; cursor: pointer; margin-bottom: 0.5rem;">🚪 Đăng Xuất</button>
                        <button style="width: 100%; padding: 0.75rem; border: 1px solid #fecaca; background: white; color: #dc2626; border-radius: 6px; cursor: pointer;">🗑️ Xóa Tài Khoản</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    saveProfile() {
        showNotification('✅ Hồ Sơ đã được cập nhật!', 'success');
    }

    logout() {
        localStorage.removeItem('currentUser');
        showNotification('👋 Đã đăng xuất!', 'info');
        setTimeout(() => location.reload(), 1500);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateDashboard = new MindMateUserDashboard();
});
