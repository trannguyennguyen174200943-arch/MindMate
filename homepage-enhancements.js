// MindMate Homepage Enhancements
class MindMateHomepageEnhancements {
    constructor() {
        this.initScrollEffects();
        this.initCTAButtons();
        this.initSocialProof();
        this.initNewsletterSignup();
    }

    initScrollEffects() {
        // Parallax scrolling
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const hero = document.querySelector('.hero-section');
            if (hero) {
                hero.style.backgroundPosition = `center ${scrollTop * 0.5}px`;
            }
        });

        // Fade in on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('[data-fade-in]').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }

    initCTAButtons() {
        const ctaButtons = document.querySelectorAll('[data-cta-action]');
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.getAttribute('data-cta-action');
                this.handleCTAAction(action);
            });
        });
    }

    handleCTAAction(action) {
        const actions = {
            'download': () => showNotification('📱 Tải xuống MindMate ngay!', 'info'),
            'signup': () => this.showSignupModal(),
            'learn-more': () => showNotification('📚 Tìm hiểu thêm về MindMate Pro!', 'info'),
            'contact': () => window.mindmateHelp?.toggleContact()
        };
        
        if (actions[action]) {
            actions[action]();
        }
    }

    showSignupModal() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        `;
        modal.innerHTML = `
            <div style="background: white; border-radius: 12px; padding: 2rem; max-width: 400px; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
                <h3 style="color: #7c3aed; margin: 0 0 1rem;">🎉 Chào mừng đến MindMate!</h3>
                <p style="color: #64748b; margin: 0 0 1.5rem;">Bắt đầu hành trình wellness của bạn hôm nay</p>
                <div style="display: grid; gap: 0.75rem; margin-bottom: 1.5rem;">
                    <input type="email" placeholder="Nhập email của bạn" style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                    <input type="password" placeholder="Tạo mật khẩu" style="width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 6px;">
                </div>
                <button onclick="this.parentElement.parentElement.remove()" style="width: 100%; padding: 0.75rem; background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; margin-bottom: 0.5rem;">Đăng Ký Miễn Phí</button>
                <button onclick="this.parentElement.parentElement.remove()" style="width: 100%; padding: 0.75rem; background: white; border: 1px solid #e2e8f0; color: #7c3aed; border-radius: 6px; cursor: pointer;">Đóng</button>
            </div>
        `;
        document.body.appendChild(modal);
    }

    initSocialProof() {
        const proof = document.createElement('div');
        proof.id = 'social-proof-section';
        proof.style.cssText = `
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            padding: 3rem 2rem;
            margin: 2rem 0;
            border-radius: 12px;
            text-align: center;
        `;
        proof.innerHTML = `
            <h3 style="color: #1e293b; margin: 0 0 2rem;">🌟 Được Tin Tưởng Bởi</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem;">
                <div style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                    <p style="margin: 0 0 0.5rem; font-size: 2rem;">50K+</p>
                    <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Người Dùng Hoạt Động</p>
                </div>
                <div style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                    <p style="margin: 0 0 0.5rem; font-size: 2rem;">4.8★</p>
                    <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Đánh Giá Trên App Store</p>
                </div>
                <div style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                    <p style="margin: 0 0 0.5rem; font-size: 2rem;">125K+</p>
                    <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Giờ Thiền</p>
                </div>
                <div style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                    <p style="margin: 0 0 0.5rem; font-size: 2rem;">30+</p>
                    <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Quốc Gia</p>
                </div>
            </div>
        `;
        
        const container = document.querySelector('.features-section');
        if (container) {
            container.insertAdjacentElement('afterend', proof);
        }
    }

    initNewsletterSignup() {
        const newsletter = document.createElement('div');
        newsletter.id = 'newsletter-section';
        newsletter.style.cssText = `
            background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%);
            color: white;
            padding: 3rem 2rem;
            margin: 2rem 0;
            border-radius: 12px;
            text-align: center;
        `;
        newsletter.innerHTML = `
            <h3 style="margin: 0 0 0.5rem; font-size: 1.75rem;">📧 Đăng Ký Newsletter</h3>
            <p style="margin: 0 0 1.5rem; opacity: 0.9;">Nhận tips wellness hàng tuần và cập nhật mới nhất</p>
            <div style="display: flex; gap: 0.5rem; max-width: 500px; margin: 0 auto;">
                <input type="email" placeholder="Nhập email của bạn..." style="flex: 1; padding: 0.75rem; border: none; border-radius: 6px; background: rgba(255,255,255,0.2); color: white; outline: none;">
                <button onclick="window.mindmateHomepage?.subscribeNewsletter()" style="padding: 0.75rem 1.5rem; background: white; color: #7c3aed; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">Đăng Ký</button>
            </div>
        `;
        
        const container = document.querySelector('body');
        if (container) {
            container.insertBefore(newsletter, container.querySelector('footer'));
        }
    }

    subscribeNewsletter() {
        showNotification('✅ Cảm ơn bạn đã đăng ký! Kiểm tra email của bạn.', 'success');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateHomepage = new MindMateHomepageEnhancements();
});
