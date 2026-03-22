// MindMate Advanced Notifications System
class MindMateNotificationCenter {
    constructor() {
        this.initNotificationCenter();
        this.initPushNotifications();
        this.initNotificationPreferences();
    }

    initNotificationCenter() {
        const container = document.createElement('div');
        container.id = 'notification-center';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 400px;
            pointer-events: none;
        `;
        document.body.appendChild(container);

        // Add CSS for notifications
        const style = document.createElement('style');
        style.textContent = `
            .notification-toast {
                pointer-events: auto;
                background: white;
                border-radius: 12px;
                padding: 1rem;
                margin-bottom: 0.5rem;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                animation: slideIn 0.3s ease-out;
                border-left: 4px solid #7c3aed;
            }
            
            .notification-toast.success {
                border-left-color: #10b981;
                background: linear-gradient(135deg, #f0fdf4 0%, #f0fdf4 100%);
            }
            
            .notification-toast.error {
                border-left-color: #ef4444;
                background: linear-gradient(135deg, #fef2f2 0%, #fef2f2 100%);
            }
            
            .notification-toast.warning {
                border-left-color: #f59e0b;
                background: linear-gradient(135deg, #fffbeb 0%, #fffbeb 100%);
            }
            
            .notification-toast.info {
                border-left-color: #06b6d4;
                background: linear-gradient(135deg, #f0f9ff 0%, #f0f9ff 100%);
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    showNotification(message, type = 'info', duration = 4000) {
        const container = document.getElementById('notification-center');
        const toast = document.createElement('div');
        toast.className = `notification-toast ${type}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        toast.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="display: flex; gap: 0.75rem; flex: 1;">
                    <span style="font-size: 20px;">${icons[type] || '📢'}</span>
                    <p style="margin: 0; color: #1e293b;">${message}</p>
                </div>
                <button style="background: none; border: none; font-size: 1.25rem; cursor: pointer; opacity: 0.6; padding: 0;" onclick="this.parentElement.parentElement.remove();">×</button>
            </div>
        `;
        
        container.appendChild(toast);
        
        if (duration > 0) {
            setTimeout(() => {
                toast.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => toast.remove(), 300);
            }, duration);
        }
    }

    initPushNotifications() {
        // Schedule daily reminders
        const scheduleReminder = (time, message) => {
            const now = new Date();
            const target = new Date();
            const [hours, minutes] = time.split(':');
            target.setHours(parseInt(hours), parseInt(minutes), 0);
            
            if (target < now) {
                target.setDate(target.getDate() + 1);
            }
            
            const timeout = target - now;
            setTimeout(() => {
                this.showNotification(message, 'info');
                // Repeat daily
                setInterval(() => {
                    this.showNotification(message, 'info');
                }, 24 * 60 * 60 * 1000);
            }, timeout);
        };

        // Sample daily reminders
        scheduleReminder('08:00', '🌅 Guten Morgen! Hãy bắt đầu ngày mới với thiền buổi sáng');
        scheduleReminder('12:00', '🌤️ Đã đến giờ ăn trưa rồi! Hãy thư giãn một chút');
        scheduleReminder('20:00', '🌙 Buổi tối rồi! Hãy chuẩn bị cho giấc ngủ ngon');
    }

    initNotificationPreferences() {
        const widget = document.createElement('div');
        widget.id = 'notification-preferences-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); color: white;">
                <h3><i class="fas fa-bell"></i> Cài Đặt Thông Báo</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div style="display: grid; gap: 1rem;">
                    ${this.createToggleSetting('pushNotifications', 'Thông báo Push', true)}
                    ${this.createToggleSetting('dailyReminders', 'Nhắc nhở Hàng Ngày', true)}
                    ${this.createToggleSetting('friendActivity', 'Hoạt động Bạn bè', true)}
                    ${this.createToggleSetting('achievements', 'Thành Tích & Giải Thưởng', true)}
                    ${this.createToggleSetting('communityEvents', 'Sự Kiện Cộng Đồng', true)}
                    ${this.createToggleSetting('newFeatures', 'Tính Năng Mới', false)}
                    
                    <div style="border-top: 1px solid #e2e8f0; padding-top: 1rem; margin-top: 1rem;">
                        <h4 style="color: #7c3aed; margin: 0 0 0.75rem;">Thời gian im lặng</h4>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                            <input type="time" value="22:00" style="padding: 0.5rem; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.9rem;">
                            <input type="time" value="08:00" style="padding: 0.5rem; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.9rem;">
                        </div>
                        <p style="font-size: 0.85rem; color: #94a3b8; margin: 0.5rem 0 0;">Không nhận thông báo từ 22:00 đến 08:00</p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    createToggleSetting(id, label, enabled) {
        return `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: #f8fafc; border-radius: 6px;">
                <label style="margin: 0; font-weight: 500; color: #1e293b;">${label}</label>
                <label style="position: relative; display: inline-block; width: 50px; height: 26px;">
                    <input type="checkbox" ${enabled ? 'checked' : ''} style="opacity: 0; width: 0; height: 0;">
                    <span style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #cbd5e1; transition: 0.3s; border-radius: 26px;"></span>
                </label>
            </div>
        `;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateNotifications = new MindMateNotificationCenter();
});
