/**
 * Главный JavaScript soubor pro aplikaci Ankety
 */

// Dokumentace quando je DOM připraven
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplikace Ankety načtena');
});

/**
 * Validace emailu
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Zobrazení notifikace
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Animace
 */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/**
 * Konfirmace akce
 */
function confirmAction(message = 'Jste si jisti, že chcete provést tuto akci?') {
    return confirm(message);
}

/**
 * Disablování tlačítka během odesílání formuláře
 */
function disableFormOnSubmit(formSelector) {
    const form = document.querySelector(formSelector);
    if (form) {
        form.addEventListener('submit', function() {
            const buttons = form.querySelectorAll('button[type="submit"]');
            buttons.forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.6';
                btn.style.cursor = 'not-allowed';
            });
        });
    }
}

/**
 * Formátování data
 */
function formatDate(dateString) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('cs-CZ', options);
}

/**
 * Export dat do CSV
 */
function exportToCSV(filename = 'export.csv') {
    const table = document.querySelector('table');
    if (!table) {
        showNotification('Tabulka nebyla nalezena', 'error');
        return;
    }

    let csv = [];
    const rows = table.querySelectorAll('tr');

    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        const csvRow = [];
        cols.forEach(col => {
            csvRow.push('"' + col.textContent.trim().replace(/"/g, '""') + '"');
        });
        csv.push(csvRow.join(','));
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + csv.join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', filename);
    link.click();
}

/**
 * Inicializace Tooltipů
 */
function initTooltips() {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    tooltips.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: #374151;
                color: white;
                padding: 5px 10px;
                border-radius: 4px;
                font-size: 0.85rem;
                white-space: nowrap;
                z-index: 1000;
                margin-top: -30px;
            `;
            document.body.appendChild(tooltip);

            const rect = this.getBoundingClientRect();
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = (rect.top - 10) + 'px';

            this.addEventListener('mouseleave', () => tooltip.remove(), { once: true });
        });
    });
}

/**
 * Refresh stránky
 */
function refreshPage() {
    location.reload();
}

/**
 * Kontrola připojení k internetu
 */
function checkConnection() {
    return navigator.onLine;
}

/**
 * Log na serverový konzolu (debug)
 */
function logDebug(message, data = null) {
    console.log(`[DEBUG] ${message}`, data || '');
}

// Inicializace na страninку
window.addEventListener('load', function() {
    // Disablování formulářů během odesílání
    disableFormOnSubmit('#surveyForm');
    disableFormOnSubmit('#surveyResponseForm');

    // Inicializace tooltipů
    initTooltips();

    // Kontrola připojení
    if (!checkConnection()) {
        showNotification('Nemáte připojení k internetu', 'error');
    }
});
