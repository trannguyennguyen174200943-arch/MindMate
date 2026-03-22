// MindMate Footer with Links & Resources
class MindMateFooter {
    constructor() {
        this.initFooter();
    }

    initFooter() {
        const footer = document.createElement('footer');
        footer.id = 'mindmate-footer';
        footer.style.cssText = `
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
            color: #e2e8f0;
            padding: 3rem 2rem 1rem;
            margin-top: 3rem;
            border-top: 1px solid #334155;
        `;
        footer.innerHTML = `
            <div style="max-width: 1200px; margin: 0 auto;">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-bottom: 2rem;">
                    <!-- About Section -->
                    <div>
                        <h4 style="color: #7c3aed; margin: 0 0 1rem; font-size: 1.1rem;">🧘 Về MindMate</h4>
                        <p style="margin: 0; font-size: 0.9rem; line-height: 1.6; color: #cbd5e1;">
                            MindMate là ứng dụng wellness toàn diện hỗ trợ sức khỏe tâm thần, thiền định, tập thể dục và xây dựng cộng đồng hỗ trợ.
                        </p>
                    </div>

                    <!-- Features -->
                    <div>
                        <h4 style="color: #7c3aed; margin: 0 0 1rem; font-size: 1.1rem;">✨ Tính Năng Chính</h4>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🧠 Thiền & Tâm Lý</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">💪 Bài Tập & Thử Thách</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🤖 AI Wellness Coach</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📊 Phân Tích & Insight</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">👥 Cộng Đồng & Bạn Bè</a></li>
                        </ul>
                    </div>

                    <!-- Resources -->
                    <div>
                        <h4 style="color: #7c3aed; margin: 0 0 1rem; font-size: 1.1rem;">📚 Tài Nguyên</h4>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📖 Blog & Bài Viết</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🎓 Khóa Học Miễn Phí</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🎬 Video Hướng Dẫn</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">❓ Trợ Giúp & FAQ</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📧 Newsletter</a></li>
                        </ul>
                    </div>

                    <!-- Company -->
                    <div>
                        <h4 style="color: #7c3aed; margin: 0 0 1rem; font-size: 1.1rem;">🏢 Công Ty</h4>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🔗 Về Chúng Tôi</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">👔 Tuyển Dụng</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📰 Tin Tức</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📧 Liên Hệ</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🤝 Đối Tác</a></li>
                        </ul>
                    </div>

                    <!-- Legal -->
                    <div>
                        <h4 style="color: #7c3aed; margin: 0 0 1rem; font-size: 1.1rem;">⚖️ Pháp Lý</h4>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📋 Điều Khoản Dịch Vụ</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🔒 Chính Sách Bảo Mật</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">🍪 Cookie & Theo Dõi</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">⚙️ Cài Đặt Cookie</a></li>
                            <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #cbd5e1; text-decoration: none;">📄 Tuyên Bố Khuynh Hướng</a></li>
                        </ul>
                    </div>

                    <!-- Social -->
                    <div>
                        <h4 style="color: #7c3aed; margin: 0 0 1rem; font-size: 1.1rem;">📱 Mạng Xã Hội</h4>
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #7c3aed; text-decoration: none; font-size: 1.2rem; transition: 0.3s;">👍</a>
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #7c3aed; text-decoration: none; font-size: 1.2rem; transition: 0.3s;">🐦</a>
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #7c3aed; text-decoration: none; font-size: 1.2rem; transition: 0.3s;">📷</a>
                            <a href="#" style="width: 40px; height: 40px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #7c3aed; text-decoration: none; font-size: 1.2rem; transition: 0.3s;">▶️</a>
                        </div>
                    </div>
                </div>

                <!-- Divider -->
                <div style="border-top: 1px solid #334155; padding: 1.5rem 0 0; margin: 1.5rem 0;">
                    <div style="display: grid; grid-template-columns: auto 1fr auto; gap: 1rem; align-items: center;">
                        <p style="margin: 0; font-size: 0.9rem; color: #94a3b8;">© 2026 MindMate. Bản quyền được bảo vệ.</p>
                        <div style="display: flex; justify-content: center; gap: 1rem;">
                            <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.85rem;">Điều Khoản</a>
                            <span style="color: #475569;">•</span>
                            <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.85rem;">Bảo Mật</a>
                            <span style="color: #475569;">•</span>
                            <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.85rem;">Cookie</a>
                        </div>
                        <p style="margin: 0; font-size: 0.9rem; color: #94a3b8;">v2.0 - March 2026</p>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(footer);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    new MindMateFooter();
});
