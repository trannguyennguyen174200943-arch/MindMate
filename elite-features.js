// MindMate Elite Features
class MindMateEliteFeatures {
    constructor() {
        this.initHealthCheck();
        this.initVirtualTherapist();
        this.initSocialConnection();
        this.initMoodEmergency();
        this.initPersonalizedPlans();
    }

    initHealthCheck() {
        const widget = document.createElement('div');
        widget.id = 'healthcheck-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-stethoscope"></i> Kiểm tra sức khỏe tâm thần</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>📋 Bạn cảm thấy thế nào?</h4>
                <div id="health-questions" style="margin-bottom: 1rem;"></div>
                <button onclick="window.mindmateElite.submitHealthCheck()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📊 Xem kết quả</button>
            </div>
        `;
        document.body.appendChild(widget);

        const questions = [
            'Bạn đang cảm thấy chán nản?',
            'Bạn có khó ngủ không?',
            'Bạn cảm thấy lo âu không?',
            'Bạn có năng lượng để hoạt động?',
            'Bạn cảm thấy hỗ trợ xã hội không?'
        ];

        let html = '';
        questions.forEach((q, i) => {
            html += `
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem;">${q}</label>
                    <select id="q${i}" style="width: 100%; padding: 8px; border: 1px solid #e2e8f0; border-radius: 4px;">
                        <option>Chọn...</option>
                        <option>Không</option>
                        <option>Một chút</option>
                        <option>Khá nhiều</option>
                        <option>Rất nhiều</option>
                    </select>
                </div>
            `;
        });
        document.getElementById('health-questions').innerHTML = html;
    }

    submitHealthCheck() {
        showNotification('✅ Đánh giá hoàn thành! Hãy tiếp tục chăm sóc bản thân.', 'success');
    }

    initVirtualTherapist() {
        const widget = document.createElement('div');
        widget.id = 'vtherapist-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-user-nurse"></i> Nhà trị liệu ảo</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div id="therapist-chat" style="background: #f8fafc; padding: 1rem; border-radius: 8px; min-height: 200px; margin-bottom: 1rem; overflow-y: auto; max-height: 300px;">
                    <div style="color: #7c3aed; margin-bottom: 1rem;">💬 Xin chào! Tôi là Dr. AI, nhà trị liệu ảo của bạn. Hôm nay bạn cảm thấy thế nào?</div>
                </div>
                <input type="text" id="therapist-input" placeholder="Nhập suy nghĩ của bạn..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 10px;">
                <button onclick="window.mindmateElite.therapistRespond()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📤 Gửi</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    therapistRespond() {
        const input = document.getElementById('therapist-input');
        const message = input.value;
        if (!message) return;

        const chat = document.getElementById('therapist-chat');
        chat.innerHTML += `<div style="text-align: right; color: #64748b; margin-bottom: 0.5rem;">👤 Bạn: ${message}</div>`;

        setTimeout(() => {
            let response = 'Cảm ơn bạn đã chia sẻ. Điều đó nghe có vẻ khó khăn.';
            if (message.includes('buồn')) response = '😔 Tôi hiểu bạn đang buồn. Hãy cơm hay uống nước trước.';
            if (message.includes('lo')) response = '😟 Lo âu là bình thường. Hãy làm một bài tập thở.';
            if (message.includes('vui')) response = '😄 Rất vui khi nghe tin tốt từ bạn!';

            chat.innerHTML += `<div style="color: #7c3aed; margin-bottom: 0.5rem;">💬 Dr. AI: ${response}</div>`;
            chat.scrollTop = chat.scrollHeight;
            input.value = '';
        }, 1000);
    }

    initSocialConnection() {
        const widget = document.createElement('div');
        widget.id = 'social-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-users"></i> Kết nối xã hội</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateElite.findPeers('anxiety')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👥 Tìm người cùng lo âu</button>
                <button onclick="window.mindmateElite.findPeers('depression')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👥 Tìm người cùng trầm cảm</button>
                <button onclick="window.mindmateElite.findPeers('stress')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👥 Tìm người cùng căng thẳng</button>
                <button onclick="window.mindmateElite.joinGroup()" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👥 Tham gia nhóm hỗ trợ</button>
                <button onclick="window.mindmateElite.shareStory()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📖 Chia sẻ câu chuyện</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    findPeers(type) {
        const names = { anxiety: 'lo âu', depression: 'trầm cảm', stress: 'căng thẳng' };
        showNotification(`🔍 Đang tìm người cùng ${names[type]}...`, 'success');
    }

    joinGroup() {
        showNotification('👥 Tham gia nhóm hỗ trợ thành công!', 'success');
    }

    shareStory() {
        showNotification('📖 Cảm ơn bạn đã chia sẻ câu chuyện của mình!', 'success');
    }

    initMoodEmergency() {
        const widget = document.createElement('div');
        widget.id = 'emergency-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-siren"></i> Tình huống khẩn cấp</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateElite.emergencyResponse('panic')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #ef4444 0%, #f87171 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">😰 Tôi đang hoảng sợ</button>
                <button onclick="window.mindmateElite.emergencyResponse('suicidal')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #ef4444 0%, #f87171 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">💔 Tôi có ý định tự sát</button>
                <button onclick="window.mindmateElite.emergencyResponse('selfharm')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #ef4444 0%, #f87171 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">⚠️ Tôi muốn tự làm hại</button>
                <button onclick="window.mindmateElite.emergencyResponse('abuse')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #ef4444 0%, #f87171 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🆘 Tôi đang bị lạm dụng</button>
                <div style="background: #fecaca; padding: 1rem; border-radius: 8px; margin-top: 1rem; color: #7f1d1d;">
                    <h5 style="margin-top: 0;">🚨 ĐƯỜNG DÂY SỐ XANH HỖ TRỢ TÂMSỨC</h5>
                    <p style="margin: 0.5rem 0;">📞 <strong>1900 232 389</strong></p>
                    <p style="margin: 0.5rem 0;">📞 <strong>116 (Từ điện thoại di động)</strong></p>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    emergencyResponse(type) {
        const names = {
            panic: 'hoảng sợ',
            suicidal: 'tự sát',
            selfharm: 'tự làm hại',
            abuse: 'bị lạm dụng'
        };
        showNotification(`🆘 Gọi điện ngay đến đường dây nóng: 1900 232 389`, 'warning');
    }

    initPersonalizedPlans() {
        const widget = document.createElement('div');
        widget.id = 'plans-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-calendar-check"></i> Kế hoạch cá nhân</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>📅 Kế hoạch 30 ngày của bạn</h4>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <p style="color: #7c3aed; margin-bottom: 0.5rem;">Tuần 1: Thiết lập cơ sở</p>
                    <p style="color: #64748b; margin: 0;">📌 Ngủ đầy đủ + Bài tập thở hàng ngày</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <p style="color: #7c3aed; margin-bottom: 0.5rem;">Tuần 2: Xây dựng thói quen</p>
                    <p style="color: #64748b; margin: 0;">📌 Thiền 10 phút + Ghi chép hàng ngày</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <p style="color: #7c3aed; margin-bottom: 0.5rem;">Tuần 3-4: Tăng cường</p>
                    <p style="color: #64748b; margin: 0;">📌 Tập thể dục + Kết nối xã hội</p>
                </div>
                <button onclick="window.mindmateElite.updatePlan()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📋 Cập nhật kế hoạch</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    updatePlan() {
        showNotification('✅ Kế hoạch cá nhân đã cập nhật!', 'success');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateElite = new MindMateEliteFeatures();
});
