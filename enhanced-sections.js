// MindMate Enhanced Sections - Music, Challenges, Stories
class MindMateEnhancedSections {
    constructor() {
        this.initMusicSection();
        this.initChallengeSection();
        this.initStorySection();
        this.initCommunityHighlights();
    }

    initMusicSection() {
        const section = document.createElement('section');
        section.id = 'music-section';
        section.style.cssText = `
            padding: 3rem 0;
            background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
            color: white;
            position: relative;
            overflow: hidden;
        `;
        
        section.innerHTML = `
            <div class="animated-bg" style="opacity: 0.1;">
                <div class="bg-shape bg-shape-1"></div>
                <div class="bg-shape bg-shape-2"></div>
            </div>
            <div class="container" style="position: relative; z-index: 10;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h2 style="margin: 0 0 0.5rem; font-size: 2rem;">🎵 Âm Nhạc Liệu Pháp</h2>
                    <p style="margin: 0; opacity: 0.95;">Nhạc phù hợp cho mỗi tâm trạng của bạn</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.1)'"
                         onclick="window.mindmateMusic?.playPlaylist('relax'); this.style.background='rgba(255,255,255,0.3)'">
                        <p style="font-size: 32px; margin: 0 0 0.5rem;">🧘</p>
                        <p style="margin: 0; font-weight: bold;">Thư giãn</p>
                        <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">Lo-fi & Ambient</p>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.1)'"
                         onclick="window.mindmateMusic?.playPlaylist('focus'); this.style.background='rgba(255,255,255,0.3)'">
                        <p style="font-size: 32px; margin: 0 0 0.5rem;">📚</p>
                        <p style="margin: 0; font-weight: bold;">Tập trung</p>
                        <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">Classical & Focus</p>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.1)'"
                         onclick="window.mindmateMusic?.playPlaylist('energize'); this.style.background='rgba(255,255,255,0.3)'">
                        <p style="font-size: 32px; margin: 0 0 0.5rem;">⚡</p>
                        <p style="margin: 0; font-weight: bold;">Năng lượng</p>
                        <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">Upbeat & Pop</p>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.1)'"
                         onclick="window.mindmateMusic?.playPlaylist('sleep'); this.style.background='rgba(255,255,255,0.3)'">
                        <p style="font-size: 32px; margin: 0 0 0.5rem;">😴</p>
                        <p style="margin: 0; font-weight: bold;">Ngủ</p>
                        <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">Sleep Music</p>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.1)'"
                         onclick="window.mindmateMusic?.playPlaylist('nature'); this.style.background='rgba(255,255,255,0.3)'">
                        <p style="font-size: 32px; margin: 0 0 0.5rem;">🌿</p>
                        <p style="margin: 0; font-weight: bold;">Thiên nhiên</p>
                        <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">Nature & Ambient</p>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.1)'"
                         onclick="window.mindmateMusic?.playPlaylist('chill'); this.style.background='rgba(255,255,255,0.3)'">
                        <p style="font-size: 32px; margin: 0 0 0.5rem;">☀️</p>
                        <p style="margin: 0; font-weight: bold;">Chill</p>
                        <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">Indie & Chill</p>
                    </div>
                </div>
            </div>
        `;
        
        // Chèn sau Features section
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.parentNode.insertBefore(section, featuresSection.nextSibling);
        }
    }

    initChallengeSection() {
        const section = document.createElement('section');
        section.id = 'challenge-section';
        section.style.cssText = `
            padding: 3rem 0;
            background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
            color: white;
            position: relative;
        `;
        
        section.innerHTML = `
            <div class="container" style="position: relative; z-index: 10;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h2 style="margin: 0 0 0.5rem; font-size: 2rem;">🏆 Thử Thách Hàng Ngày</h2>
                    <p style="margin: 0; opacity: 0.95;">Tham gia những thử thách giúp cải thiện sức khỏe tâm thần</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
                    <div style="background: white; color: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-8px)'; this.style.boxShadow='0 12px 30px rgba(0,0,0,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.1)'"
                         onclick="window.mindmateChallenge?.acceptChallenge('7days'); showNotification('✅ Thử thách 7 ngày được nhận!', 'success')">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                            <div>
                                <h3 style="margin: 0 0 0.5rem; font-size: 1.2rem;">7 Ngày Thiền</h3>
                                <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Thiền 10 phút mỗi ngày</p>
                            </div>
                            <p style="font-size: 32px; margin: 0;">🧘</p>
                        </div>
                        <p style="margin: 0.75rem 0 0; color: #f59e0b; font-weight: bold;">🎁 Phần thưởng: 100 Points</p>
                    </div>
                    
                    <div style="background: white; color: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-8px)'; this.style.boxShadow='0 12px 30px rgba(0,0,0,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.1)'"
                         onclick="window.mindmateChallenge?.acceptChallenge('exercise'); showNotification('✅ Thử thách tập thể dục được nhận!', 'success')">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                            <div>
                                <h3 style="margin: 0 0 0.5rem; font-size: 1.2rem;">30 Phút Tập Thể Dục</h3>
                                <p style="margin: 0; color: #64748b; font-size: 0.9rem;">4 lần mỗi tuần</p>
                            </div>
                            <p style="font-size: 32px; margin: 0;">💪</p>
                        </div>
                        <p style="margin: 0.75rem 0 0; color: #f59e0b; font-weight: bold;">🎁 Phần thưởng: 150 Points</p>
                    </div>
                    
                    <div style="background: white; color: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s;" 
                         onmouseover="this.style.transform='translateY(-8px)'; this.style.boxShadow='0 12px 30px rgba(0,0,0,0.2)'" 
                         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.1)'"
                         onclick="window.mindmateChallenge?.acceptChallenge('gratitude'); showNotification('✅ Thử thách tạ ơn được nhận!', 'success')">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                            <div>
                                <h3 style="margin: 0 0 0.5rem; font-size: 1.2rem;">Bài Tập Tạ Ơn</h3>
                                <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Viết 3 điều tạ ơn mỗi ngày</p>
                            </div>
                            <p style="font-size: 32px; margin: 0;">🙏</p>
                        </div>
                        <p style="margin: 0.75rem 0 0; color: #f59e0b; font-weight: bold;">🎁 Phần thưởng: 75 Points</p>
                    </div>
                </div>
            </div>
        `;
        
        // Chèn sau Music section
        const musicSection = document.getElementById('music-section');
        if (musicSection) {
            musicSection.parentNode.insertBefore(section, musicSection.nextSibling);
        }
    }

    initStorySection() {
        const section = document.createElement('section');
        section.id = 'story-section';
        section.style.cssText = `
            padding: 3rem 0;
            background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
            color: white;
            position: relative;
        `;
        
        section.innerHTML = `
            <div class="container" style="position: relative; z-index: 10;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h2 style="margin: 0 0 0.5rem; font-size: 2rem;">📖 Câu Chuyện Cảm Hứng</h2>
                    <p style="margin: 0; opacity: 0.95;">Chia sẻ và lắng nghe những câu chuyện thật từ cộng đồng</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.2);">
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 45px; height: 45px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">👤</div>
                            <div>
                                <p style="margin: 0; font-weight: bold;">Linh Anh</p>
                                <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">2 tuần trước</p>
                            </div>
                        </div>
                        <p style="margin: 0 0 1rem; line-height: 1.6;">
                            "MindMate đã giúp tôi giảm lo âu từ 8/10 xuống 3/10 chỉ trong 4 tuần. Tôi chưa bao giờ nghĩ rằng thiền có thể hiệu quả như vậy!"
                        </p>
                        <div style="display: flex; gap: 0.5rem;">
                            <button style="padding: 5px 12px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; color: white; cursor: pointer; font-size: 0.9rem;">❤️ 234</button>
                            <button style="padding: 5px 12px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; color: white; cursor: pointer; font-size: 0.9rem;">💬 18</button>
                        </div>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.2);">
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 45px; height: 45px; background: linear-gradient(135deg, #10b981 0%, #34d399 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">👤</div>
                            <div>
                                <p style="margin: 0; font-weight: bold;">Minh Khoa</p>
                                <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">1 tuần trước</p>
                            </div>
                        </div>
                        <p style="margin: 0 0 1rem; line-height: 1.6;">
                            "Công việc rất căng thẳng, nhưng các bài tập hàng ngày trong MindMate giúp tôi bình tĩnh lại. Cảm ơn MindMate!"
                        </p>
                        <div style="display: flex; gap: 0.5rem;">
                            <button style="padding: 5px 12px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; color: white; cursor: pointer; font-size: 0.9rem;">❤️ 156</button>
                            <button style="padding: 5px 12px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; color: white; cursor: pointer; font-size: 0.9rem;">💬 12</button>
                        </div>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.2);">
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="width: 45px; height: 45px; background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">👤</div>
                            <div>
                                <p style="margin: 0; font-weight: bold;">Hương Giang</p>
                                <p style="margin: 0.25rem 0 0; opacity: 0.8; font-size: 0.9rem;">3 ngày trước</p>
                            </div>
                        </div>
                        <p style="margin: 0 0 1rem; line-height: 1.6;">
                            "Tôi rất sợ hãi trước đây, nhưng nhờ vào chatbot AI và các bài tập grounding, tôi đã vượt qua những cơn hoảng sợ."
                        </p>
                        <div style="display: flex; gap: 0.5rem;">
                            <button style="padding: 5px 12px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; color: white; cursor: pointer; font-size: 0.9rem;">❤️ 512</button>
                            <button style="padding: 5px 12px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; color: white; cursor: pointer; font-size: 0.9rem;">💬 45</button>
                        </div>
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 2rem;">
                    <button onclick="window.mindmateStory?.shareStory()" style="padding: 12px 30px; background: white; color: #ec4899; border: none; border-radius: 25px; font-weight: bold; cursor: pointer; font-size: 1rem; transition: all 0.3s;" 
                            onmouseover="this.style.transform='scale(1.05)'" 
                            onmouseout="this.style.transform='scale(1)'">
                        📝 Chia sẻ câu chuyện của bạn
                    </button>
                </div>
            </div>
        `;
        
        // Chèn sau Challenge section
        const challengeSection = document.getElementById('challenge-section');
        if (challengeSection) {
            challengeSection.parentNode.insertBefore(section, challengeSection.nextSibling);
        }
    }

    initCommunityHighlights() {
        // Tạo dữ liệu cho community highlights
        const highlights = {
            totalUsers: 50000,
            meditationHours: 125000,
            dailyActive: 15000,
            successStories: 3850
        };
        localStorage.setItem('communityHighlights', JSON.stringify(highlights));
    }
}

// Music Playlist Handler
class MindMateMusicHandler {
    playPlaylist(type) {
        const names = {
            relax: '🧘 Thư giãn',
            focus: '📚 Tập trung',
            energize: '⚡ Năng lượng',
            sleep: '😴 Ngủ',
            nature: '🌿 Thiên nhiên',
            chill: '☀️ Chill'
        };
        showNotification(`🎵 Đang phát: ${names[type]}`, 'success');
    }
}

// Challenge Handler
class MindMateChallengeHandler {
    acceptChallenge(type) {
        const names = {
            '7days': '7 Ngày Thiền',
            'exercise': '30 Phút Tập Thể Dục',
            'gratitude': 'Bài Tập Tạ Ơn'
        };
        const challenges = JSON.parse(localStorage.getItem('activeChallenges') || '[]');
        challenges.push({
            type: type,
            name: names[type],
            startDate: new Date().toISOString(),
            completed: false
        });
        localStorage.setItem('activeChallenges', JSON.stringify(challenges));
    }
}

// Story Handler
class MindMateStoryHandler {
    shareStory() {
        showNotification('📖 Cảm ơn bạn đã chia sẻ! +50 Points', 'success');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateEnhancedSections = new MindMateEnhancedSections();
    window.mindmateMusic = new MindMateMusicHandler();
    window.mindmateChallenge = new MindMateChallengeHandler();
    window.mindmateStory = new MindMateStoryHandler();
});
