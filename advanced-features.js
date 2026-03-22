// MindMate Advanced Features (tập tin rút gọn)
class MindMateAdvancedFeatures {
    constructor() {
        this.initMoodPrediction();
        this.initEmotionAnalyzer();
        this.initBreathingExercises();
        this.initMusicTherapy();
        this.initStressGauge();
    }

    initMoodPrediction() {
        const widget = document.createElement('div');
        widget.id = 'prediction-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-crystal-ball"></i> Dự đoán tâm trạng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>📊 Dự báo 3 ngày tới:</h4>
                <p>🟢 Ngày mai: Tốt</p>
                <p>🟡 Ngày kia: Trung bình</p>
                <p>🟢 Ngày thứ ba: Tốt</p>
            </div>
        `;
        document.body.appendChild(widget);
    }

    initEmotionAnalyzer() {
        const widget = document.createElement('div');
        widget.id = 'emotion-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-brain"></i> Phân tích cảm xúc</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <textarea id="emotion-text" placeholder="Viết cảm xúc của bạn..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 80px; margin-bottom: 10px; resize: none;"></textarea>
                <button onclick="window.mindmateAdvanced.analyzeEmotion()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🔍 Phân tích</button>
                <div id="emotion-result" style="margin-top: 1rem;"></div>
            </div>
        `;
        document.body.appendChild(widget);
    }

    analyzeEmotion() {
        const text = document.getElementById('emotion-text').value;
        if (!text) return;

        let emotion = 'Trung lập';
        if (text.includes('vui') || text.includes('hạnh phúc')) emotion = '😄 Vui vẻ';
        else if (text.includes('buồn') || text.includes('khó')) emotion = '😢 Buồn';
        else if (text.includes('lo') || text.includes('sợ')) emotion = '😟 Lo âu';
        else if (text.includes('tức') || text.includes('giận')) emotion = '😠 Giận dỗi';

        document.getElementById('emotion-result').innerHTML = `
            <div style="background: #f8fafc; padding: 1rem; border-radius: 8px;">
                <h5 style="color: #7c3aed;">Phát hiện: ${emotion}</h5>
                <p style="color: #64748b;">Hãy chăm sóc bản thân và tìm kiếm sự hỗ trợ khi cần thiết.</p>
            </div>
        `;
        showNotification('✅ Phân tích hoàn thành!', 'success');
    }

    initBreathingExercises() {
        const widget = document.createElement('div');
        widget.id = 'breathing-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-wind"></i> Bài tập thở</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateAdvanced.startBreathing('box')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📦 Box Breathing (4-4-4-4)</button>
                <button onclick="window.mindmateAdvanced.startBreathing('478')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🫁 4-7-8 Breathing</button>
                <button onclick="window.mindmateAdvanced.startBreathing('alternate')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🔄 Lũng Lạc Hít Thở</button>
                <button onclick="window.mindmateAdvanced.startBreathing('energize')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">⚡ Hít thở kích thích</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    startBreathing(type) {
        const names = {
            box: 'Box Breathing',
            478: '4-7-8 Breathing',
            alternate: 'Lũng Lạc Hít Thở',
            energize: 'Hít thở kích thích'
        };
        showNotification(`🫁 Bắt đầu ${names[type]}...`, 'success');
    }

    initMusicTherapy() {
        const widget = document.createElement('div');
        widget.id = 'music-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-music"></i> Nhạc liệu pháp</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateAdvanced.playMusic('relax')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 Thư giãn</button>
                <button onclick="window.mindmateAdvanced.playMusic('focus')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">📚 Tập trung</button>
                <button onclick="window.mindmateAdvanced.playMusic('energize')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">⚡ Năng lượng</button>
                <button onclick="window.mindmateAdvanced.playMusic('sleep')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">😴 Ngủ</button>
                <button onclick="window.mindmateAdvanced.playMusic('nature')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🌿 Thiên nhiên</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    playMusic(type) {
        const names = {
            relax: '🧘 Thư giãn',
            focus: '📚 Tập trung',
            energize: '⚡ Năng lượng',
            sleep: '😴 Ngủ',
            nature: '🌿 Thiên nhiên'
        };
        showNotification(`🎵 Đang phát: ${names[type]}`, 'success');
    }

    initStressGauge() {
        const widget = document.createElement('div');
        widget.id = 'stress-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-gauge"></i> Thước căng thẳng</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>😟 Bạn cảm thấy căng thẳng như thế nào? (0-10)</h4>
                <input type="range" id="stress-slider" min="0" max="10" value="5" style="width: 100%; cursor: pointer; margin-bottom: 1rem;" oninput="window.mindmateAdvanced.updateStress(this.value)">
                <div id="stress-feedback" style="background: #fbbf24; padding: 1rem; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
        document.body.appendChild(widget);
        this.updateStress(5);
    }

    updateStress(value) {
        let message = 'Bình tĩnh 😌';
        let bg = 'linear-gradient(135deg, #10b981 0%, #34d399 100%)';
        
        if (value > 7) message = 'Rất căng thẳng 😰';
        else if (value > 5) message = 'Hơi căng thẳng 😟';
        else if (value > 3) message = 'Bình thường 😐';
        
        if (value > 7) bg = 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)';
        else if (value > 5) bg = 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)';

        document.getElementById('stress-feedback').style.background = bg;
        document.getElementById('stress-feedback').style.color = 'white';
        document.getElementById('stress-feedback').innerHTML = `<h5 style="margin: 0;">${message}</h5><p style="margin: 0.5rem 0 0;">Cấp độ: ${value}/10</p>`;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateAdvanced = new MindMateAdvancedFeatures();
});
