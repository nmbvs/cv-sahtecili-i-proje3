document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const heroSection = document.getElementById('hero-section');
    const uploadSection = document.getElementById('upload-section');
    const scanningSection = document.getElementById('scanning-section');
    const resultsSection = document.getElementById('results-section');
    const resetBtn = document.getElementById('reset-btn');

    // Drag & Drop Events
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', function() {
        if (this.files.length) {
            handleFile(this.files[0]);
        }
    });

    resetBtn.addEventListener('click', resetApp);

    function handleFile(file) {
        // Transition to scanning UI
        heroSection.classList.add('hidden');
        uploadSection.classList.add('hidden');
        scanningSection.classList.remove('hidden');

        simulateAnalysis();
    }

    function simulateAnalysis() {
        const steps = [
            document.getElementById('step-1'),
            document.getElementById('step-2'),
            document.getElementById('step-3'),
            document.getElementById('step-4')
        ];

        // Step 1: Extract Text
        setTimeout(() => {
            steps[0].classList.add('completed');
            steps[1].classList.remove('pending');
        }, 1500);

        // Step 2: Blacklist Check
        setTimeout(() => {
            steps[1].classList.add('completed');
            steps[2].classList.remove('pending');
        }, 3000);

        // Step 3: Consistency Analysis
        setTimeout(() => {
            steps[2].classList.add('completed');
            steps[3].classList.remove('pending');
        }, 4500);

        // Step 4: Finalize
        setTimeout(() => {
            steps[3].classList.add('completed');
            
            // Show Results
            setTimeout(() => {
                showResults(92); // Simulated High Fraud Score
            }, 500);

        }, 6000);
    }

    function showResults(score) {
        scanningSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');

        animateScore(score);
        populateReport();
    }

    function animateScore(targetScore) {
        const scoreElement = document.getElementById('final-score');
        const circle = document.getElementById('score-ring');
        const badge = document.getElementById('score-badge');
        
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        
        // Determine color based on score
        let strokeColor = '#4ade80'; // Low risk
        if (targetScore > 30) strokeColor = '#fbbf24'; // Medium
        if (targetScore > 70) strokeColor = '#ef4444'; // High
        
        circle.style.stroke = strokeColor;
        
        let currentScore = 0;
        const duration = 1500; // ms
        const interval = 20;
        const step = targetScore / (duration / interval);

        const counter = setInterval(() => {
            currentScore += step;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(counter);
                
                // Set Badge
                if (targetScore > 70) {
                    badge.textContent = "Yüksek Riskli Özgeçmiş";
                    badge.className = "score-badge badge-high";
                } else if (targetScore > 30) {
                    badge.textContent = "Şüpheli Tutarsızlıklar";
                    badge.className = "score-badge badge-medium";
                } else {
                    badge.textContent = "Güvenilir Görünüyor";
                    badge.className = "score-badge badge-low";
                }
            }
            
            scoreElement.textContent = Math.round(currentScore);
            
            // Animate SVG Circle
            const offset = circumference - (currentScore / 100) * circumference;
            circle.style.strokeDashoffset = offset;
            
        }, interval);
    }

    function populateReport() {
        const reasoningEl = document.getElementById('ai-reasoning');
        const tagsContainer = document.getElementById('suspicious-tags');
        
        // Mock Response corresponding to our n8n JSON setup
        reasoningEl.innerHTML = `<strong>AI Analiz Raporu:</strong> Özgeçmişte birbirine zıt düşen iki şirkette aynı anda tam zamanlı çalışma iddiaları tespit edildi. Ayrıca bu şirketler, bilinen sahte kurumlar veritabanıyla (Blacklist) eşleşmektedir. Kariyer tarihçesi tutarsız ve manipüle edilmiş görünmektedir.`;
        
        // Mock Tags
        const fakeCompanies = ["Aperture Science", "Massive Dynamic"];
        tagsContainer.innerHTML = ''; // Clear
        
        fakeCompanies.forEach(company => {
            const tag = document.createElement('div');
            tag.className = 'tag';
            tag.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${company}`;
            tagsContainer.appendChild(tag);
        });
    }

    function resetApp() {
        resultsSection.classList.add('hidden');
        heroSection.classList.remove('hidden');
        uploadSection.classList.remove('hidden');
        
        // Reset Steps
        const steps = document.querySelectorAll('.scanning-steps li');
        steps.forEach((step, index) => {
            step.classList.remove('completed');
            if (index !== 0) step.classList.add('pending');
        });
        
        // Reset Circle
        const circle = document.getElementById('score-ring');
        const circumference = circle.r.baseVal.value * 2 * Math.PI;
        circle.style.strokeDashoffset = circumference;
        document.getElementById('final-score').textContent = "0";
        
        fileInput.value = '';
    }
});
