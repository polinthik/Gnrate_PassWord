// ========== ПЕРЕВОДЫ ==========
const translations = {
    ru: {
        'index.title': 'Генератор и оценщик паролей',
        'index.title1': 'ГЕНЕРАТОР И',
        'index.title2': 'ОЦЕНЩИК ПАРОЛЕЙ',
        'index.sub': '>_ Ваша безопасность начинается здесь. Генерируйте сложные пароли и проверяйте, выдержат ли они атаку злоумышленников. Быстро, бесплатно и надежно.',
        'index.card1.h3': 'Сгенерировать пароль',
        'index.card1.p': 'Мгновенно создавайте надежные, уникальные пароли. Задайте длину и типы символов — получите ключ, который выдержит любые атаки.',
        'index.card2.h3': 'Проверить безопасность пароля',
        'index.card2.p': 'Оцените степень защиты вашего пароля в реальном времени. Узнайте, сколько времени потребуется злоумышленнику на взлом, и получите рекомендации по усилению.',
        'index.li1': 'Проект создан в рамках краевого кейс-турнира по программированию "Код ИТ" 2026.',
        'index.li2': 'Разработчик Malin_ovka',
        'gnr.title': 'Генерация пароля',
        'gnr.h1': 'ГЕНЕРАЦИЯ ПАРОЛЯ',
        'gnr.length': 'Длина пароля (4-32):',
        'gnr.upper': 'Прописные буквы (A-Z)',
        'gnr.lower': 'Строчные буквы (a-z)',
        'gnr.digits': 'Цифры (0-9)',
        'gnr.special': 'Спецсимволы (!@#$%^&*)',
        'gnr.generate': 'Сгенерировать',
        'gnr.yourPassword': 'Ваш пароль:',
        'gnr.copy': 'Копировать',
        'gnr.copied': 'Скопировано!',
        'gnr.back': 'Назад',
        'gnr.li1': 'Проект создан в рамках краевого кейс-турнира по программированию "Код ИТ" 2026.',
        'gnr.li2': 'Командой Solo creating 2.0',
        'safety.title': 'Проверка пароля',
        'safety.h1': 'ПРОВЕРКА БЕЗОПАСНОСТИ',
        'safety.label': 'Введите пароль для проверки:',
        'safety.placeholder': 'Введите пароль...',
        'safety.check': 'Проверить',
        'safety.strength': 'Надёжность:',
        'safety.back': 'Назад',
        'safety.li1': 'Проект создан в рамках краевого кейс-турнира по программированию "Код ИТ" 2026.',
        'safety.li2': 'Командой Solo creating 2.0',
        'footer.copy': '© 2026 Генератор и оценщик паролей',
        'footer.note': 'Безопасность в ваших руках',
        'theme.light': 'Светлая тема',
        'theme.dark': 'Тёмная тема',
        'tip.header': 'СОВЕТ ДНЯ',
        'tip.footer': 'Совет обновляется каждый день',
        'time.label': 'Примерное время взлома: ',
        'strength.critical': 'КРИТИЧЕСКИ СЛАБЫЙ',
        'strength.excellent': 'ОТЛИЧНЫЙ',
        'strength.good': 'ХОРОШИЙ',
        'strength.medium': 'СРЕДНИЙ',
        'strength.weak': 'СЛАБЫЙ',
        'time.instant': 'мгновенно',
        'time.100years': 'более 100 лет',
        'time.months': 'от нескольких месяцев до года',
        'time.days': 'от нескольких дней до недели',
        'time.minutes': 'от нескольких минут до часов',
        'details.common': '⚠ Пароль в списке распространённых!',
        'details.len_excellent': '✓ Отличная длина (12+)',
        'details.len_good': '✓ Хорошая длина (8-11)',
        'details.len_short': '✗ Слишком короткий (рекомендуется 8+)',
        'details.upper_yes': '✓ Есть прописные',
        'details.upper_no': '✗ Нет прописных',
        'details.lower_yes': '✓ Есть строчные',
        'details.lower_no': '✗ Нет строчных',
        'details.digit_yes': '✓ Есть цифры',
        'details.digit_no': '✗ Нет цифр',
        'details.special_yes': '✓ Есть спецсимволы',
        'details.special_no': '✗ Нет спецсимволов',
        'details.repeats': '⚠ Много повторений',
        'alert.category': 'Выберите хотя бы одну категорию символов!',
        'alert.generate_first': 'Сначала сгенерируйте пароль!',
        'alert.enter_password': 'Введите пароль!'
    },
    en: {
        'index.title': 'Password Generator & Checker',
        'index.title1': 'PASSWORD GENERATOR AND',
        'index.title2': 'STRENGTH CHECKER',
        'index.sub': '>_ Your security starts here. Generate strong passwords and check if they can withstand attacker attempts. Fast, free and reliable.',
        'index.card1.h3': 'Generate a password',
        'index.card1.p': 'Instantly create strong, unique passwords. Set the length and character types — get a key that withstands any attack.',
        'index.card2.h3': 'Check password strength',
        'index.card2.p': 'Rate your password\'s protection in real time. Find out how long it would take an attacker to crack it and get tips to strengthen it.',
        'index.li1': 'Created for the regional programming case tournament "Code IT" 2026.',
        'index.li2': 'Developer: Malin_ovka',
        'gnr.title': 'Password generation',
        'gnr.h1': 'PASSWORD GENERATION',
        'gnr.length': 'Password length (4-32):',
        'gnr.upper': 'Uppercase (A-Z)',
        'gnr.lower': 'Lowercase (a-z)',
        'gnr.digits': 'Digits (0-9)',
        'gnr.special': 'Special characters (!@#$%^&*)',
        'gnr.generate': 'Generate',
        'gnr.yourPassword': 'Your password:',
        'gnr.copy': 'Copy',
        'gnr.copied': 'Copied!',
        'gnr.back': 'Back',
        'gnr.li1': 'Created for the regional programming case tournament "Code IT" 2026.',
        'gnr.li2': 'Team Solo creating 2.0',
        'safety.title': 'Password check',
        'safety.h1': 'SECURITY CHECK',
        'safety.label': 'Enter a password to check:',
        'safety.placeholder': 'Enter password...',
        'safety.check': 'Check',
        'safety.strength': 'Strength:',
        'safety.back': 'Back',
        'safety.li1': 'Created for the regional programming case tournament "Code IT" 2026.',
        'safety.li2': 'Team Solo creating 2.0',
        'footer.copy': '© 2026 Password Generator & Checker',
        'footer.note': 'Security is in your hands',
        'theme.light': 'Light theme',
        'theme.dark': 'Dark theme',
        'tip.header': 'TIP OF THE DAY',
        'tip.footer': 'Updated daily',
        'time.label': 'Estimated time to crack: ',
        'strength.critical': 'CRITICALLY WEAK',
        'strength.excellent': 'EXCELLENT',
        'strength.good': 'GOOD',
        'strength.medium': 'MEDIUM',
        'strength.weak': 'WEAK',
        'time.instant': 'instantly',
        'time.100years': 'over 100 years',
        'time.months': 'from months to a year',
        'time.days': 'from days to a week',
        'time.minutes': 'from minutes to hours',
        'details.common': '⚠ This password is on the common list!',
        'details.len_excellent': '✓ Excellent length (12+)',
        'details.len_good': '✓ Good length (8-11)',
        'details.len_short': '✗ Too short (8+ recommended)',
        'details.upper_yes': '✓ Has uppercase',
        'details.upper_no': '✗ No uppercase',
        'details.lower_yes': '✓ Has lowercase',
        'details.lower_no': '✗ No lowercase',
        'details.digit_yes': '✓ Has digits',
        'details.digit_no': '✗ No digits',
        'details.special_yes': '✓ Has special characters',
        'details.special_no': '✗ No special characters',
        'details.repeats': '⚠ Many repeated characters',
        'alert.category': 'Select at least one character category!',
        'alert.generate_first': 'Generate a password first!',
        'alert.enter_password': 'Enter a password!'
    }
};

let currentLang = 'ru';

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || key;
}

// ========== ГЕНЕРАТОР ==========
function generatePassword() {
    const length = parseInt(document.getElementById('length')?.value) || 12;
    const useUpper = document.getElementById('useUpper')?.checked || false;
    const useLower = document.getElementById('useLower')?.checked || false;
    const useDigits = document.getElementById('useDigits')?.checked || false;
    const useSpecial = document.getElementById('useSpecial')?.checked || false;

    if (!useUpper && !useLower && !useDigits && !useSpecial) {
        alert(t('alert.category'));
        return null;
    }

    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const digits = '0123456789';
    const special = '!@#$%^&*()_+=-{}[]:;"\'<>,.?/|\\~';

    let charSets = [];
    if (useUpper) charSets.push(upper);
    if (useLower) charSets.push(lower);
    if (useDigits) charSets.push(digits);
    if (useSpecial) charSets.push(special);

    let allChars = charSets.join('');
    let passwordChars = [];

    for (let set of charSets) {
        passwordChars.push(set[Math.floor(Math.random() * set.length)]);
    }
    for (let i = passwordChars.length; i < length; i++) {
        passwordChars.push(allChars[Math.floor(Math.random() * allChars.length)]);
    }
    for (let i = passwordChars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
    }
    return passwordChars.join('');
}

// ========== ПРОВЕРКА ==========
const commonPasswords = ['password', '123456', '12345678', '1234', 'qwerty', '12345', 'dragon', 'baseball', 'football', 'letmein', 'monkey', '696969', 'abc123', 'mustang', 'michael', 'shadow', 'master', 'jennifer', '111111', 'superman', 'harley', '1234567', 'hunter', 'trustno1', 'ranger', 'buster', 'thomas', 'tigger', 'robert', 'soccer', 'batman', 'test', 'pass', 'hello', 'admin', 'welcome', 'qwerty123', '123qwe', '1q2w3e', 'q1w2e3'];

function checkPasswordStrength(password) {
    if (!password) return null;
    let score = 0, details = [];

    if (commonPasswords.includes(password.toLowerCase())) {
        return { score: 0, strength: t('strength.critical'), time: t('time.instant'), details: [t('details.common')] };
    }

    const len = password.length;
    if (len >= 12) { score += 2; details.push(t('details.len_excellent')); }
    else if (len >= 8) { score += 1; details.push(t('details.len_good')); }
    else details.push(t('details.len_short'));

    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-={}\[\]:;"'<>,.?/|\\~]/.test(password);

    if (hasUpper) { score += 1; details.push(t('details.upper_yes')); } else details.push(t('details.upper_no'));
    if (hasLower) { score += 1; details.push(t('details.lower_yes')); } else details.push(t('details.lower_no'));
    if (hasDigit) { score += 1; details.push(t('details.digit_yes')); } else details.push(t('details.digit_no'));
    if (hasSpecial) { score += 1; details.push(t('details.special_yes')); } else details.push(t('details.special_no'));

    if (new Set(password).size < len * 0.7) {
        details.push(t('details.repeats'));
        score -= 0.5;
    }

    let strength, time;
    if (score >= 6) { strength = t('strength.excellent'); time = t('time.100years'); }
    else if (score >= 4) { strength = t('strength.good'); time = t('time.months'); }
    else if (score >= 2) { strength = t('strength.medium'); time = t('time.days'); }
    else { strength = t('strength.weak'); time = t('time.minutes'); }

    return { score: Math.min(6, Math.max(0, score)), strength, time, details };
}

// ========== СОВЕТЫ ДНЯ ==========
const tips = {
    ru: [
        "Пароль из 12 случайных символов взламывается более 100 лет.",
        "Не используйте один пароль для разных сайтов.",
        "Двухфакторная аутентификация делает аккаунт на 99.9% безопаснее.",
        "Самые частые пароли: '123456', 'password', 'qwerty'.",
        "Одна заглавная буква и цифра увеличивают сложность в сотни раз.",
        "Фразы-пароли легко запомнить, но трудно взломать.",
        "Никогда не сообщайте пароль по телефону — это мошенники.",
        "Меняйте пароли от важных аккаунтов раз в 3-6 месяцев.",
        "Пароль 'admin123' взламывается мгновенно.",
        "Длина важнее сложности. 16 символов — ваш лучший друг.",
        "Проверьте утечку пароля на haveibeenpwned.com",
        "Биометрия (отпечаток, Face ID) удобна и безопасна.",
        "Не сохраняйте пароли в браузере на общих ПК.",
        "Спецсимволы полезны, но не заменяют длину пароля."
    ],
    en: [
        "A 12-character random password takes over 100 years to crack.",
        "Never reuse the same password across different sites.",
        "Two-factor authentication makes an account 99.9% more secure.",
        "The most common passwords: '123456', 'password', 'qwerty'.",
        "One uppercase letter and one digit multiply complexity by hundreds.",
        "Passphrases are easy to remember but hard to crack.",
        "Never share your password by phone — that's scammers.",
        "Change passwords for important accounts every 3-6 months.",
        "The password 'admin123' is cracked instantly.",
        "Length beats complexity. 16 characters is your best friend.",
        "Check if your password was leaked at haveibeenpwned.com",
        "Biometrics (fingerprint, Face ID) is convenient and secure.",
        "Do not save passwords in shared browsers.",
        "Special characters help, but do not replace length."
    ]
};

function displayDailyTip() {
    const tipDiv = document.getElementById('dailyTip');
    if (!tipDiv) return;
    const list = tips[currentLang] || tips.ru;
    let idx = Math.floor(Math.random() * list.length);
    try {
        const today = new Date().toDateString();
        const stored = localStorage.getItem('tipDate');
        const savedIdx = localStorage.getItem('tipIndex');
        const parsed = parseInt(savedIdx, 10);
        if (stored === today && !isNaN(parsed) && parsed >= 0 && parsed < list.length) {
            idx = parsed;
        } else {
            localStorage.setItem('tipDate', today);
            localStorage.setItem('tipIndex', String(idx));
        }
    } catch (e) {}
    tipDiv.innerHTML = `<div class="tip-header"><i class="fas fa-microchip"></i><span>${t('tip.header')}</span></div>
        <div class="tip-content">${list[idx]}</div>
        <div class="tip-footer"><i class="fas fa-sync-alt"></i> ${t('tip.footer')}</div>`;
}

// ========== ТЕМА ==========
function injectThemeStyles() {
    if (document.getElementById('themeStylesDynamic')) return;
    const style = document.createElement('style');
    style.id = 'themeStylesDynamic';
    style.textContent = `
        .top-controls {
            position: fixed; top: 20px; right: 24px; z-index: 1001;
            display: flex; gap: 8px; align-items: center;
        }
        .top-controls .theme-toggle-fixed,
        .top-controls .lang-toggle-fixed {
            position: static; top: auto; right: auto; z-index: auto;
        }
        .theme-toggle-fixed, .lang-toggle-fixed {
            display: inline-flex; align-items: center; gap: 8px;
            padding: 10px 16px;
            background: rgba(0, 20, 0, 0.85);
            color: #00ff73;
            border: 1.5px solid rgba(0, 255, 115, 0.6);
            font-family: 'Share Tech Mono', monospace;
            font-size: 14px; text-transform: uppercase; letter-spacing: 1px;
            cursor: pointer; backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            box-shadow: 0 0 10px rgba(0, 255, 115, 0.3);
        }
        .lang-toggle-fixed { font-weight: 700; letter-spacing: 2px; padding: 10px 14px; }
        .theme-toggle-fixed:hover, .lang-toggle-fixed:hover {
            background: #00ff73; color: #000;
            box-shadow: 0 0 18px rgba(0, 255, 115, 0.7);
        }
        @media (max-width: 768px) {
            .top-controls { top: 12px; right: 12px; gap: 6px; }
            .theme-toggle-fixed, .lang-toggle-fixed { padding: 8px 12px; font-size: 12px; }
            .lang-toggle-fixed { padding: 8px 10px; }
        }
        body.light-mode { background-color: #e4faef; color: #0b3d2e; }
        body.light-mode .cyber-bg { background: radial-gradient(circle at 20% 30%, #e4faef, #a8e8c7); }
        body.light-mode .grid-overlay {
            background-image:
                linear-gradient(rgba(14, 159, 120, 0.18) 1px, transparent 1px),
                linear-gradient(90deg, rgba(14, 159, 120, 0.18) 1px, transparent 1px);
        }
        body.light-mode .scan-lines {
            background: repeating-linear-gradient(0deg, rgba(14, 159, 120, 0.05) 0px, rgba(14, 159, 120, 0.05) 2px, transparent 2px, transparent 6px);
        }
        body.light-mode .noise { opacity: 0.12; mix-blend-mode: multiply; }
        body.light-mode .neon-title {
            color: #0e9f78;
            text-shadow: 0 0 4px rgba(92, 196, 154, 0.7), 0 0 12px rgba(92, 196, 154, 0.5);
        }
        body.light-mode .neon-green {
            color: #0b7c5e;
            text-shadow: 0 0 6px rgba(92, 196, 154, 0.6);
        }
        body.light-mode .cyber-sub {
            color: #0b3d2e; border-left-color: #0e9f78;
            background: linear-gradient(90deg, rgba(92, 196, 154, 0.3), transparent);
        }
        body.light-mode .cyber-card {
            background: rgba(255, 255, 255, 0.78);
            border-color: #5cc49a;
            box-shadow: 0 8px 24px rgba(14, 159, 120, 0.16);
        }
        body.light-mode .cyber-card::before {
            background: linear-gradient(90deg, #0e9f78, #5cc49a, #a8e8c7);
        }
        body.light-mode .cyber-card:hover {
            border-color: #0e9f78;
            box-shadow: 0 0 22px rgba(14, 159, 120, 0.35), 0 8px 20px rgba(14, 159, 120, 0.2);
        }
        body.light-mode .cyber-card h3 {
            background: linear-gradient(135deg, #063b2c, #0e9f78);
            -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        body.light-mode .cyber-card p { color: #1f5c49; }
        body.light-mode .cyber-btn,
        body.light-mode .copy-btn {
            background: rgba(255, 255, 255, 0.75);
            border-color: #0e9f78; color: #0e9f78;
        }
        body.light-mode .cyber-btn:hover,
        body.light-mode .copy-btn:hover {
            background: #0e9f78; color: #e4faef;
            box-shadow: 0 0 16px rgba(14, 159, 120, 0.45);
        }
        body.light-mode .glitch-list li { border-bottom-color: #a8e8c7; color: #0b3d2e; }
        body.light-mode .glitch-list li:hover {
            background: rgba(14, 159, 120, 0.08); border-left-color: #0e9f78;
        }
        body.light-mode .glitch-list i { color: #0e9f78; }
        body.light-mode .cyber-footer { border-top-color: #5cc49a; color: #1f5c49; }
        body.light-mode .generator-panel,
        body.light-mode .checker-panel {
            background: rgba(255, 255, 255, 0.8);
            border-color: #5cc49a;
            box-shadow: 0 8px 26px rgba(14, 159, 120, 0.14);
        }
        body.light-mode .param-group label,
        body.light-mode .input-group label { color: #0b3d2e; }
        body.light-mode .param-nogroup input[type="number"],
        body.light-mode .param-group input[type="number"],
        body.light-mode .input-group input {
            background: #ffffff; border-color: #0e9f78; color: #063b2c;
        }
        body.light-mode input::placeholder { color: #5c8a7a; }
        body.light-mode .result-label,
        body.light-mode .strength-text { color: #0e9f78; }
        body.light-mode .password-display {
            background: #e4faef; border-color: #0e9f78; color: #063b2c;
        }
        body.light-mode .progress-bar { background: #a8e8c7; }
        body.light-mode .progress-fill {
            background: #0e9f78; box-shadow: 0 0 5px rgba(14, 159, 120, 0.5);
        }
        body.light-mode .details {
            background: rgba(168, 232, 199, 0.32);
            border-left-color: #0e9f78; color: #0b3d2e;
        }
        body.light-mode .time-info { color: #b45309; }
        body.light-mode .param-group label::before {
            background: #ffffff; border-color: #0e9f78;
            box-shadow: 0 0 4px rgba(14, 159, 120, 0.25);
        }
        body.light-mode .param-group input[type="checkbox"]:checked + label::before {
            background: #0e9f78; border-color: #0e9f78;
            box-shadow: 0 0 8px rgba(14, 159, 120, 0.5);
        }
        body.light-mode .param-group input[type="checkbox"]:checked + label::after {
            color: #e4faef;
        }
        body.light-mode .param-group label:hover::before {
            border-color: #0e9f78;
            box-shadow: 0 0 8px rgba(14, 159, 120, 0.45);
        }
        body.light-mode .back-link-fixed {
            color: #0e9f78; background: rgba(228, 250, 239, 0.94);
            border-color: #0e9f78; box-shadow: 0 4px 14px rgba(14, 159, 120, 0.25);
        }
        body.light-mode .back-link-fixed:hover { color: #e4faef; background: #0e9f78; }
        body.light-mode .toggle-password { color: #0e9f78; }
        body.light-mode .toggle-password:hover { color: #063b2c; }
        body.light-mode .cyber-tip {
            background: rgba(168, 232, 199, 0.4); border-left-color: #0e9f78;
        }
        body.light-mode .cyber-tip::before {
            background: linear-gradient(90deg, transparent, rgba(14, 159, 120, 0.12), transparent);
        }
        body.light-mode .tip-header i,
        body.light-mode .tip-header span { color: #0e9f78; }
        body.light-mode .tip-content { color: #0b3d2e; }
        body.light-mode .tip-footer {
            color: #1f5c49; border-top-color: rgba(14, 159, 120, 0.35);
        }
        body.light-mode .theme-toggle-fixed,
        body.light-mode .lang-toggle-fixed {
            background: rgba(255, 255, 255, 0.9);
            color: #0e9f78;
            border-color: #0e9f78;
            box-shadow: 0 4px 14px rgba(14, 159, 120, 0.25);
        }
        body.light-mode .theme-toggle-fixed:hover,
        body.light-mode .lang-toggle-fixed:hover {
            background: #0e9f78; color: #e4faef;
        }
    `;
    document.head.appendChild(style);
}

function ensureTopControls() {
    let controls = document.getElementById('topControls');
    if (!controls) {
        controls = document.createElement('div');
        controls.id = 'topControls';
        controls.className = 'top-controls';
        document.body.appendChild(controls);
    }

    // Кнопка языка
    let langBtn = document.getElementById('langToggle');
    if (!langBtn) {
        langBtn = document.createElement('button');
        langBtn.id = 'langToggle';
        langBtn.className = 'lang-toggle-fixed';
        langBtn.type = 'button';
        langBtn.textContent = currentLang === 'ru' ? 'EN' : 'RU';
        controls.appendChild(langBtn);
    }

    // Кнопка темы — берём существующую или создаём
    let themeBtn = document.getElementById('themeToggle');
    if (!themeBtn) {
        themeBtn = document.createElement('button');
        themeBtn.id = 'themeToggle';
        themeBtn.className = 'theme-toggle-fixed';
        themeBtn.type = 'button';
        themeBtn.title = 'Переключить тему';
        themeBtn.innerHTML = '<i class="fas fa-sun"></i> <span>Светлая тема</span>';
    }
    if (themeBtn.parentNode !== controls) {
        controls.appendChild(themeBtn);
    }

    return controls;
}

function updateThemeButton() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const isLight = document.body.classList.contains('light-mode');
    btn.innerHTML = isLight
        ? `<i class="fas fa-moon"></i> <span>${t('theme.dark')}</span>`
        : `<i class="fas fa-sun"></i> <span>${t('theme.light')}</span>`;
}

function applyTheme(theme, save = true) {
    document.body.classList.toggle('light-mode', theme === 'light');
    if (save) {
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }
    updateThemeButton();
}

function refreshStrengthColors() {
    const checkBtn = document.getElementById('checkBtn');
    const resultPanel = document.getElementById('resultPanel');
    if (checkBtn && resultPanel && resultPanel.style.display !== 'none') {
        checkBtn.click();
    }
}

function initTheme() {
    injectThemeStyles();
    ensureTopControls();

    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}

    if (saved === 'light' || saved === 'dark') {
        applyTheme(saved, false);
    } else {
        const prefersLight = window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: light)').matches;
        applyTheme(prefersLight ? 'light' : 'dark', false);
    }

    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.onclick = () => {
            const isLight = document.body.classList.contains('light-mode');
            applyTheme(isLight ? 'dark' : 'light');
            refreshStrengthColors();
        };
    }
}

// ========== ЯЗЫК ==========
function applyTranslations() {
    const lang = currentLang;
    document.documentElement.lang = lang;
    const L = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (L[key] !== undefined) el.textContent = L[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (L[key] !== undefined) el.setAttribute('placeholder', L[key]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (L[key] !== undefined) el.setAttribute('title', L[key]);
    });

    const page = document.body.getAttribute('data-page');
    if (page && L[page + '.title']) document.title = L[page + '.title'];

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.textContent = lang === 'ru' ? 'EN' : 'RU';
        langBtn.title = lang === 'ru' ? 'Switch to English' : 'Переключить на русский';
    }

    updateThemeButton();
    displayDailyTip();

    const checkBtn = document.getElementById('checkBtn');
    const resultPanel = document.getElementById('resultPanel');
    if (checkBtn && resultPanel && resultPanel.style.display !== 'none') {
        checkBtn.click();
    }
}

function initLang() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    if (saved === 'ru' || saved === 'en') {
        currentLang = saved;
    } else {
        const nav = (navigator.language || 'ru').toLowerCase();
        currentLang = nav.startsWith('ru') ? 'ru' : 'en';
    }
    ensureTopControls();
    applyTranslations();

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.onclick = () => {
            currentLang = currentLang === 'ru' ? 'en' : 'ru';
            try { localStorage.setItem('lang', currentLang); } catch (e) {}
            applyTranslations();
        };
    }
}

// ========== ЗАПУСК ==========
document.addEventListener('DOMContentLoaded', () => {
    // Генерация
    const genBtn = document.getElementById('generateBtn');
    const pwdResult = document.getElementById('passwordResult');
    if (genBtn && pwdResult) {
        genBtn.onclick = () => {
            const pwd = generatePassword();
            if (pwd) {
                pwdResult.textContent = pwd;
                pwdResult.style.transform = 'skew(1deg)';
                setTimeout(() => pwdResult.style.transform = '', 150);
            }
        };
    }
    // Копирование
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn && pwdResult) {
        copyBtn.onclick = () => {
            const pwd = pwdResult.textContent;
            if (pwd && pwd !== '••••••••') {
                navigator.clipboard.writeText(pwd);
                copyBtn.innerHTML = `<i class="fas fa-check"></i> <span>${t('gnr.copied')}</span>`;
                setTimeout(() => {
                    copyBtn.innerHTML = `<i class="fas fa-copy"></i> <span>${t('gnr.copy')}</span>`;
                }, 2000);
            } else alert(t('alert.generate_first'));
        };
    }
    // Проверка
    const checkBtn = document.getElementById('checkBtn');
    const pwdInput = document.getElementById('passwordInput');
    const resultPanel = document.getElementById('resultPanel');
    if (checkBtn && pwdInput) {
        checkBtn.onclick = () => {
            const pwd = pwdInput.value;
            if (!pwd) { alert(t('alert.enter_password')); return; }
            const res = checkPasswordStrength(pwd);
            if (!res) return;
            resultPanel.style.display = 'block';
            const fill = document.getElementById('strengthFill');
            if (fill) fill.style.width = (res.score / 6) * 100 + '%';
            const strengthText = document.getElementById('strengthText');
            if (strengthText) strengthText.textContent = res.strength;
            const timeInfo = document.getElementById('timeInfo');
            if (timeInfo) timeInfo.innerHTML = `<i class="fas fa-clock"></i> ${t('time.label')}${res.time}`;
            const detailsDiv = document.getElementById('details');
            if (detailsDiv) detailsDiv.innerHTML = res.details.map(d => `<div>${d}</div>`).join('');

            const isLight = document.body.classList.contains('light-mode');
            if (fill) {
                fill.style.background = res.score >= 4
                    ? (isLight ? '#0e9f78' : '#00ff73')
                    : res.score >= 2
                        ? (isLight ? '#d98218' : '#ffaa44')
                        : (isLight ? '#d93838' : '#ff4444');
            }

            resultPanel.style.transform = 'translateX(2px)';
            setTimeout(() => resultPanel.style.transform = '', 150);
        };
    }
    // Глазик
    const toggle = document.getElementById('togglePassword');
    const pwdField = document.getElementById('passwordInput');
    if (toggle && pwdField) {
        toggle.onclick = () => {
            const isPass = pwdField.type === 'password';
            pwdField.type = isPass ? 'text' : 'password';
            const icon = toggle.querySelector('i');
            const isLight = document.body.classList.contains('light-mode');
            if (isPass) {
                icon.className = 'fas fa-eye-slash';
                if (isLight) {
                    toggle.style.textShadow = '';
                    pwdField.style.borderColor = '#0e9f78';
                    pwdField.style.boxShadow = '0 0 10px rgba(14,159,120,0.3)';
                } else {
                    toggle.style.textShadow = '0 0 8px #00ff73';
                    pwdField.style.borderColor = '#00ff73';
                    pwdField.style.boxShadow = '0 0 10px rgba(0,255,115,0.3)';
                }
            } else {
                icon.className = 'fas fa-eye';
                toggle.style.textShadow = '';
                pwdField.style.borderColor = '';
                pwdField.style.boxShadow = '';
            }
        };
    }
    // Эффект заголовка
    const title = document.querySelector('.neon-title');
    if (title) {
        document.onmousemove = (e) => {
            let x = (e.clientX / window.innerWidth) * 4 - 2;
            let y = (e.clientY / window.innerHeight) * 2 - 1;
            title.style.transform = `translate(${x * 0.8}px, ${y * 0.5}px)`;
        };
    }
    // Свечение карточек
    const cards = document.querySelectorAll('.cyber-card');
    cards.forEach(c => {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.style.boxShadow = '0 0 25px rgba(0,255,255,0.6)';
                    setTimeout(() => e.target.style.boxShadow = '', 500);
                }
            });
        }, { threshold: 0.2 });
        obs.observe(c);
    });

    // Тема и язык
    initTheme();
    initLang();
});