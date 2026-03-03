document.addEventListener('DOMContentLoaded', () => {
    // --- AI Detector Logic ---
    const analyzeBtn = document.getElementById('analyze-btn');
    const analysisInput = document.getElementById('analysis-input');
    const analysisResults = document.getElementById('analysis-results');
    const steps = document.querySelectorAll('.step');
    const finalResult = document.getElementById('final-result');

    const suspiciousKeywords = ['login', 'verify', 'account', 'secure', 'bank', 'password', 'paypal', 'microsoft', 'urgent', 'winner', 'free'];
    const suspiciousDomains = ['.net', '.xyz', '.info', '.biz', '-login', '-secure', 'verification'];

    analyzeBtn.addEventListener('click', async () => {
        const input = analysisInput.value.trim();
        if (!input) return;

        // Reset and show
        analysisResults.classList.remove('hidden');
        finalResult.innerHTML = '';
        steps.forEach(s => s.classList.remove('done', 'active'));

        // Run steps with delay
        for (let i = 0; i < steps.length; i++) {
            steps[i].classList.add('active');
            await new Promise(r => setTimeout(r, 800));
            steps[i].classList.remove('active');
            steps[i].classList.add('done');
        }

        // Simple mock logic
        const lowerInput = input.toLowerCase();
        let isSuspicious = false;

        if (input.includes('http') || input.includes('.')) {
            // Check domain patterns
            if (suspiciousDomains.some(d => lowerInput.includes(d))) isSuspicious = true;
            if (suspiciousKeywords.some(k => lowerInput.includes(k))) isSuspicious = true;
        } else {
            // Check text patterns
            const foundKeywords = suspiciousKeywords.filter(k => lowerInput.includes(k));
            if (foundKeywords.length > 2) isSuspicious = true;
        }

        if (isSuspicious) {
            finalResult.innerHTML = '⚠️ SUSPICIOUS DETECTED: High risk of phishing. Do not click links.';
            finalResult.className = 'final-result result-warning';
        } else {
            finalResult.innerHTML = '✅ ANALYSIS CLEAR: This content appears to be safe.';
            finalResult.className = 'final-result result-safe';
        }
    });

    // --- Simulator Logic ---
    const simContainer = document.getElementById('sim-container');
    const startSimBtn = document.getElementById('start-sim-btn');

    const scenarios = [
        {
            title: 'The "Urgent" Account Verification',
            from: 'Security Team <security@paypaI-support.net>',
            subject: 'Unauthorized login attempt on your account',
            body: `Dear User,<br><br>We detected a suspicious login from a new device in Moscow, Russia. If this was not you, please verify your identity immediately to prevent account suspension.<br><br>
                   <a href="#" class="email-cta">Verify My Identity Now</a><br><br>
                   Thanks,<br>The Security Team`,
            isPhish: true,
            hint: 'Check the sender domain: paypaI (with an "I") support.net'
        }
    ];

    startSimBtn.addEventListener('click', () => {
        const current = scenarios[0];
        simContainer.innerHTML = `
            <div class="sim-screen">
                <h3>Spot the Threat</h3>
                <div class="email-view">
                    <div class="email-header">
                        <p><strong>From:</strong> ${current.from}</p>
                        <p><strong>Subject:</strong> ${current.subject}</p>
                    </div>
                    <div class="email-body">
                        ${current.body}
                    </div>
                </div>
                <div class="sim-actions">
                    <button class="btn btn-primary" id="sim-report">Report as Phish</button>
                    <button class="btn btn-secondary" id="sim-safe">Mark as Safe</button>
                </div>
            </div>
        `;

        document.getElementById('sim-report').addEventListener('click', () => showSimResult(true, current));
        document.getElementById('sim-safe').addEventListener('click', () => showSimResult(false, current));
    });

    function showSimResult(userSaidPhish, scenario) {
        const correct = userSaidPhish === scenario.isPhish;
        simContainer.innerHTML = `
            <div class="sim-result ${correct ? 'result-safe' : 'result-warning'}" style="padding: 2rem; border-radius: 12px; text-align: center;">
                <h3>${correct ? 'Well Done!' : 'Be Careful!'}</h3>
                <p style="margin: 1rem 0;">${correct ? 'You correctly identified the threat.' : 'You missed a potential phishing attack.'}</p>
                <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 8px; text-align: left; font-size: 0.9rem;">
                    <strong>Why?</strong> ${scenario.hint}
                </div>
                <button class="btn btn-primary" style="margin-top: 2rem;" onclick="location.reload()">Reset Simulation</button>
            </div>
        `;
    }

    // --- Dashboard Stats Animation ---
    const stats = [
        { id: 'stat-protections', val: 1240582 },
        { id: 'stat-blocked', val: 42891 }
    ];

    function animateStats() {
        stats.forEach(stat => {
            const el = document.getElementById(stat.id);
            let current = stat.val - 50;
            setInterval(() => {
                current += Math.floor(Math.random() * 5);
                el.innerText = current.toLocaleString();
            }, 3000);
        });
    }

    animateStats();

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
