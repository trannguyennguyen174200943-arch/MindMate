// MindMate Help Center & Support System
class MindMateHelpCenter {
    constructor() {
        this.initHelpCenter();
        this.initFAQ();
        this.initContactSupport();
    }

    initHelpCenter() {
        const widget = document.createElement('div');
        widget.id = 'help-center-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: white;">
                <h3><i class="fas fa-question-circle"></i> Trung Tâm Trợ Giúp</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 500px; overflow-y: auto;">
                <div style="display: grid; gap: 1rem; margin-bottom: 1.5rem;">
                    <input type="text" placeholder="🔍 Tìm kiếm trợ giúp..." style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                </div>
                
                <div style="display: grid; gap: 0.75rem;">
                    <button onclick="window.mindmateHelp?.toggleFAQ()" style="text-align: left; padding: 1rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer;">
                        <div style="font-weight: bold; color: #1e293b;">❓ Câu Hỏi Thường Gặp</div>
                        <div style="font-size: 0.85rem; color: #64748b;">Các câu hỏi phổ biến từ người dùng</div>
                    </button>

                    <button onclick="window.mindmateHelp?.toggleTutorials()" style="text-align: left; padding: 1rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer;">
                        <div style="font-weight: bold; color: #1e293b;">🎓 Hướng Dẫn & Tài Nguyên</div>
                        <div style="font-size: 0.85rem; color: #64748b;">Học cách sử dụng MindMate</div>
                    </button>

                    <button onclick="window.mindmateHelp?.toggleContact()" style="text-align: left; padding: 1rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer;">
                        <div style="font-weight: bold; color: #1e293b;">💬 Liên Hệ Hỗ Trợ</div>
                        <div style="font-size: 0.85rem; color: #64748b;">Gửi câu hỏi hoặc báo cáo vấn đề</div>
                    </button>

                    <button style="text-align: left; padding: 1rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer;">
                        <div style="font-weight: bold; color: #1e293b;">📱 Trạng Thái Hệ Thống</div>
                        <div style="font-size: 0.85rem; color: #64748b;">Kiểm tra các sự cố dịch vụ</div>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    initFAQ() {
        const widget = document.createElement('div');
        widget.id = 'faq-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%); color: white;">
                <h3><i class="fas fa-list"></i> Câu Hỏi Thường Gặp</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content" style="max-height: 500px; overflow-y: auto;">
                ${this.generateFAQItems()}
            </div>
        `;
        document.body.appendChild(widget);
    }

    generateFAQItems() {
        const faqs = [
            {
                q: 'MindMate là gì?',
                a: 'MindMate là ứng dụng wellness toàn diện giúp quản lý sức khỏe tâm thần, thiền định, tập thể dục và cộng đồng hỗ trợ.'
            },
            {
                q: 'Tôi có thể sử dụng MindMate miễn phí không?',
                a: 'Có! MindMate cung cấp các tính năng cơ bản miễn phí và các tính năng cao cấp thêm với gói Premium.'
            },
            {
                q: 'Làm cách nào để bắt đầu thiền?',
                a: 'Chỉ cần nhấp vào "Thiền" trên trang chính, chọn một khóa thiền và bắt đầu. Bạn có thể chọn từ 5 đến 30 phút.'
            },
            {
                q: 'Dữ liệu của tôi có an toàn không?',
                a: 'Vâng, chúng tôi sử dụng mã hóa end-to-end và tuân thủ các tiêu chuẩn bảo mật quốc tế.'
            },
            {
                q: 'Tôi có thể hủy gói Premium bất kỳ lúc nào không?',
                a: 'Có, bạn có thể hủy bất kỳ lúc nào từ cài đặt tài khoản mà không cần phải chứng minh.'
            }
        ];

        return faqs.map((item, i) => `
            <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 0.75rem;">
                <button onclick="this.parentElement.querySelector('[data-answer]').style.display = this.parentElement.querySelector('[data-answer]').style.display === 'none' ? 'block' : 'none'" style="width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 0;">
                    <p style="margin: 0; font-weight: bold; color: #1e293b;">❓ ${item.q}</p>
                </button>
                <p data-answer style="margin: 0.75rem 0 0; color: #475569; font-size: 0.9rem; display: none; line-height: 1.6;">${item.a}</p>
            </div>
        `).join('');
    }

    initContactSupport() {
        const widget = document.createElement('div');
        widget.id = 'contact-support-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.style.zIndex = '1000';
        widget.innerHTML = `
            <div class="widget-header" style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white;">
                <h3><i class="fas fa-headset"></i> Liên Hệ Hỗ Trợ</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <div style="display: grid; gap: 1rem; margin-bottom: 1.5rem;">
                    <input type="text" placeholder="Tên của bạn" style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                    <input type="email" placeholder="Email" style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                    <select style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                        <option>Chọn chủ đề</option>
                        <option>Báo cáo lỗi</option>
                        <option>Yêu cầu tính năng</option>
                        <option>Hỗ trợ kỹ thuật</option>
                        <option>Phản hồi chung</option>
                    </select>
                    <textarea placeholder="Mô tả chi tiết..." style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px; min-height: 120px; resize: vertical;"></textarea>
                    <button onclick="window.mindmateHelp?.sendSupport()" style="width: 100%; padding: 0.75rem; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">📤 Gửi</button>
                </div>

                <div style="border-top: 1px solid #e2e8f0; padding-top: 1rem;">
                    <h4 style="color: #7c3aed; margin: 0 0 0.75rem;">📞 Thông Tin Liên Hệ</h4>
                    <div style="display: grid; gap: 0.5rem; font-size: 0.9rem;">
                        <p style="margin: 0;"><strong>Email:</strong> support@mindmate.com</p>
                        <p style="margin: 0;"><strong>Chat:</strong> 24/7 Online</p>
                        <p style="margin: 0;"><strong>Phone:</strong> +84 28 1234 5678</p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    toggleFAQ() {
        const widget = document.getElementById('faq-widget');
        widget.style.display = widget.style.display === 'none' ? 'block' : 'none';
    }

    toggleTutorials() {
        showNotification('📚 Hướng dẫn sẽ sớm được thêm vào!', 'info');
    }

    toggleContact() {
        const widget = document.getElementById('contact-support-widget');
        widget.style.display = widget.style.display === 'none' ? 'block' : 'none';
    }

    sendSupport() {
        showNotification('✅ Tin nhắn đã được gửi! Chúng tôi sẽ liên hệ với bạn sớm.', 'success');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateHelp = new MindMateHelpCenter();
});
