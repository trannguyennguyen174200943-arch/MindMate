// MindMate Authentication System
class MindMateAuth {
    constructor() {
        this.initAuth();
    }

    initAuth() {
        this.setupDemoAccounts();
        this.checkLoginStatus();
        this.createAuthModal();
    }

    setupDemoAccounts() {
        const accounts = [
            { email: 'free@mindmate.ai', password: 'free123', name: 'Bạn', type: 'free' },
            { email: 'premium@mindmate.ai', password: 'premium123', name: 'Premium User', type: 'premium' }
        ];
        if (!localStorage.getItem('mindmateAccounts')) {
            localStorage.setItem('mindmateAccounts', JSON.stringify(accounts));
        }
    }

    createAuthModal() {
        const modal = document.createElement('div');
        modal.id = 'auth-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 10001;
        `;

        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 400px; width: 90%;">
                <h2 style="text-align: center; color: #1e293b; margin-bottom: 1.5rem;">🧠 MindMate AI</h2>
                
                <form id="loginForm" style="display: block;">
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 0.5rem;">Email</label>
                        <input type="email" id="loginEmail" placeholder="Nhập email" required style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 0.5rem;">Mật khẩu</label>
                        <input type="password" id="loginPassword" placeholder="Nhập mật khẩu" required style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem;">
                    </div>
                    <button type="submit" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; margin-bottom: 1rem;">Đăng nhập</button>
                </form>

                <div style="text-align: center; color: #64748b; margin: 1rem 0;">
                    <strong>Demo Accounts:</strong><br>
                    Free: free@mindmate.ai / free123<br>
                    Premium: premium@mindmate.ai / premium123
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('loginForm').addEventListener('submit', (e) => this.login(e));
    }

    login(event) {
        event.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const accounts = JSON.parse(localStorage.getItem('mindmateAccounts'));

        const account = accounts.find(a => a.email === email && a.password === password);

        if (account) {
            const session = {
                email: account.email,
                name: account.name,
                type: account.type,
                loginTime: new Date()
            };
            localStorage.setItem('mindmateSession', JSON.stringify(session));
            document.getElementById('auth-modal').style.display = 'none';
            this.showProfile();
            this.enablePremiumFeatures(account.type);
            showNotification(`✅ Chào mừng ${account.name}!`, 'success');
        } else {
            showNotification('❌ Email hoặc mật khẩu sai!', 'error');
        }
    }

    logout() {
        localStorage.removeItem('mindmateSession');
        document.getElementById('auth-modal').style.display = 'flex';
        document.getElementById('navbar-profile-container').innerHTML = '';
        document.querySelectorAll('[id*="journal"], [id*="sleep"], [id*="goal"], [id*="insights"]').forEach(el => {
            if (el.style) el.style.pointerEvents = 'none';
        });
    }

    showProfile() {
        const session = JSON.parse(localStorage.getItem('mindmateSession'));
        if (!session) return;

        const profileHTML = `
            <div style="display: flex; align-items: center; gap: 10px; margin-right: 20px;">
                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; cursor: pointer;" id="profile-avatar">
                    ${session.name.charAt(0)}
                </div>
                <div style="display: flex; flex-direction: column;">
                    <span style="font-weight: 600; color: #1e293b; font-size: 0.9rem;">${session.name}</span>
                    <span style="font-size: 0.75rem; color: #64748b;">${session.type === 'premium' ? '⭐ Premium' : 'Free'}</span>
                </div>
            </div>
            <div id="profile-menu" style="position: absolute; top: 60px; right: 20px; background: white; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); display: none; z-index: 1000; min-width: 180px;">
                <button onclick="window.mindmateAuth.logout()" style="width: 100%; padding: 12px; text-align: left; border: none; background: none; cursor: pointer; color: #ef4444; font-weight: 600; border-radius: 8px;">🚪 Đăng xuất</button>
            </div>
        `;

        const container = document.getElementById('navbar-profile-container');
        container.innerHTML = profileHTML;

        document.getElementById('profile-avatar').addEventListener('click', () => {
            const menu = document.getElementById('profile-menu');
            menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#navbar-profile-container')) {
                document.getElementById('profile-menu').style.display = 'none';
            }
        });
    }

    checkLoginStatus() {
        const session = localStorage.getItem('mindmateSession');
        if (!session) {
            document.getElementById('auth-modal').style.display = 'flex';
        } else {
            this.showProfile();
            const parsedSession = JSON.parse(session);
            this.enablePremiumFeatures(parsedSession.type);
        }
    }

    enablePremiumFeatures(type) {
        const premiumIds = ['journal-widget', 'sleep-widget', 'goal-widget', 'insights-widget', 'streaks-widget', 'meditation-widget', 'advice-widget', 'trends-widget'];
        
        if (type === 'free') {
            premiumIds.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.style.opacity = '0.5';
                    el.style.pointerEvents = 'none';
                    const lockOverlay = document.createElement('div');
                    lockOverlay.style.cssText = `
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0,0,0,0.3);
                        border-radius: 8px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: 600;
                    `;
                    lockOverlay.innerHTML = '🔒 Premium';
                    el.style.position = 'relative';
                    el.appendChild(lockOverlay);
                }
            });
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateAuth = new MindMateAuth();
});
