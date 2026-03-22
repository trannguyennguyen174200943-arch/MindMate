// MindMate Therapy Exercises
class MindMateTherapyExercises {
    constructor() {
        this.initCBT();
        this.initMindfulness();
        this.initPositivePsych();
        this.initGrounding();
        this.initProgressTracking();
    }

    initCBT() {
        const widget = document.createElement('div');
        widget.id = 'cbt-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-check-double"></i> CBT - Trị liệu hành vi nhận thức</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>📋 Bước 1: Xác định suy nghĩ tiêu cực</h4>
                <textarea id="cbt-thought" placeholder="Viết suy nghĩ tiêu cực..." style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 80px; margin-bottom: 10px; resize: none;"></textarea>
                <h4>📋 Bước 2: Xác định bằng chứng</h4>
                <textarea id="cbt-evidence" placeholder="Bằng chứng cho thấy điều đó đúng?" style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 80px; margin-bottom: 10px; resize: none;"></textarea>
                <h4>📋 Bước 3: Suy nghĩ lại</h4>
                <textarea id="cbt-reframe" placeholder="Cách suy nghĩ tích cực hơn?" style="width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 8px; min-height: 80px; margin-bottom: 10px; resize: none;"></textarea>
                <button onclick="window.mindmateTherapy.saveCBT()" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">💾 Lưu bài tập</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    saveCBT() {
        const cbt = {
            thought: document.getElementById('cbt-thought').value,
            evidence: document.getElementById('cbt-evidence').value,
            reframe: document.getElementById('cbt-reframe').value,
            date: new Date().toLocaleDateString('vi-VN')
        };
        if (cbt.thought && cbt.evidence && cbt.reframe) {
            let cbtHistory = JSON.parse(localStorage.getItem('cbtHistory') || '[]');
            cbtHistory.push(cbt);
            localStorage.setItem('cbtHistory', JSON.stringify(cbtHistory));
            showNotification('✅ Bài tập CBT đã lưu!', 'success');
            document.getElementById('cbt-thought').value = '';
            document.getElementById('cbt-evidence').value = '';
            document.getElementById('cbt-reframe').value = '';
        } else {
            showNotification('⚠️ Vui lòng điền đầy đủ thông tin', 'warning');
        }
    }

    initMindfulness() {
        const widget = document.createElement('div');
        widget.id = 'mindfulness-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-om"></i> Thiền định - Mindfulness</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateTherapy.startMindfulness('5min')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 5 phút - Quét cơ thể</button>
                <button onclick="window.mindmateTherapy.startMindfulness('10min')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 10 phút - Thở có ý thức</button>
                <button onclick="window.mindmateTherapy.startMindfulness('15min')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 15 phút - Thiền toàn thân</button>
                <button onclick="window.mindmateTherapy.startMindfulness('20min')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧘 20 phút - Thiền sâu</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    startMindfulness(duration) {
        showNotification(`🧘 Bắt đầu ${duration}...`, 'success');
    }

    initPositivePsych() {
        const widget = document.createElement('div');
        widget.id = 'pospsych-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-heart"></i> Tâm lý học tích cực</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateTherapy.startExercise('gratitude')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🙏 Bài tập tạ ơn</button>
                <button onclick="window.mindmateTherapy.startExercise('strength')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">💪 Tìm sức mạnh cá nhân</button>
                <button onclick="window.mindmateTherapy.startExercise('meaning')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🎯 Tìm ý nghĩa cuộc sống</button>
                <button onclick="window.mindmateTherapy.startExercise('savor')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">😊 Thưởng thức khoảnh khắc tốt</button>
                <button onclick="window.mindmateTherapy.startExercise('act')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">✨ ACT - Chấp nhận & Hành động</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    startExercise(type) {
        const names = {
            gratitude: '🙏 Bài tập tạ ơn',
            strength: '💪 Tìm sức mạnh',
            meaning: '🎯 Tìm ý nghĩa',
            savor: '😊 Thưởng thức',
            act: '✨ ACT'
        };
        showNotification(`Bắt đầu: ${names[type]}`, 'success');
    }

    initGrounding() {
        const widget = document.createElement('div');
        widget.id = 'grounding-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-earth-americas"></i> Kỹ thuật Grounding</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <button onclick="window.mindmateTherapy.groundTechnique('5senses')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👁️ 5 Giác quan</button>
                <button onclick="window.mindmateTherapy.groundTechnique('54321')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🔢 5-4-3-2-1</button>
                <button onclick="window.mindmateTherapy.groundTechnique('cold')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧊 Nước lạnh</button>
                <button onclick="window.mindmateTherapy.groundTechnique('grounding')" style="width: 100%; padding: 10px; margin-bottom: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🌍 Chân trên đất</button>
                <button onclick="window.mindmateTherapy.groundTechnique('mental')" style="width: 100%; padding: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">🧠 Bài tập tinh thần</button>
                <button onclick="window.mindmateTherapy.groundTechnique('tapping')" style="width: 100%; padding: 10px; margin-top: 10px; background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); color: white; border: none; border-radius: 8px; cursor: pointer;">👏 EFT Tapping</button>
            </div>
        `;
        document.body.appendChild(widget);
    }

    groundTechnique(type) {
        const names = {
            '5senses': '👁️ 5 Giác quan',
            '54321': '🔢 5-4-3-2-1',
            'cold': '🧊 Nước lạnh',
            'grounding': '🌍 Chân trên đất',
            'mental': '🧠 Bài tập tinh thần',
            'tapping': '👏 EFT Tapping'
        };
        showNotification(`Thực hiện: ${names[type]}`, 'success');
    }

    initProgressTracking() {
        const widget = document.createElement('div');
        widget.id = 'progress-widget';
        widget.className = 'feature-widget';
        widget.style.display = 'none';
        widget.innerHTML = `
            <div class="widget-header">
                <h3><i class="fas fa-chart-line"></i> Theo dõi tiến bộ</h3>
                <button class="widget-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
            </div>
            <div class="widget-content">
                <h4>📊 Tiến bộ điều trị</h4>
                <p>✅ Tuần 1: Bắt đầu - 60% hoàn thành</p>
                <p>✅ Tuần 2: Cải thiện - 75% hoàn thành</p>
                <p>✅ Tuần 3: Tăng cường - 85% hoàn thành</p>
                <p>🔄 Tuần 4: Tiếp tục - 65% hoàn thành</p>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
                    <h5 style="color: #7c3aed;">💡 Lời khuyên hôm nay:</h5>
                    <p style="color: #64748b;">Hãy kiên nhẫn với bản thân. Tiến bộ có thể chậm nhưng nó luôn tích cực.</p>
                </div>
            </div>
        `;
        document.body.appendChild(widget);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    window.mindmateTherapy = new MindMateTherapyExercises();
});
