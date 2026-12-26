/**
 * PWA Install Handler - EduConnectRuben (Prompts NotebookLM)
 * Basado en la arquitectura de instalar/ de PROMPTS-EDUCATIVOS,
 * adaptado con rutas relativas para funcionar en GitHub Pages y Netlify.
 */
let deferredPrompt = null;
const installBtn = document.getElementById('pwa-install-btn');

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        installBtn.style.display = 'none';
        try {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log('[PWA] Instalación:', outcome);
        } catch (err) {
            console.error('[PWA] Error al mostrar el prompt de instalación:', err);
        } finally {
            deferredPrompt = null;
        }
    });
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) {
        installBtn.style.display = 'flex';
    }
});

window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.style.display = 'none';
    deferredPrompt = null;
    console.log('[PWA] App instalada correctamente');
});

// Registrar Service Worker en la raíz (./sw.js) para cubrir todo el alcance de la app
// incluso en subrutas de GitHub Pages (donde /instalar/sw.js limitaría el scope a /instalar/).
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' })
            .then(reg => console.log('[SW] Registrado:', reg.scope))
            .catch(err => console.error('[SW] Error:', err));
    });
}

// Aviso de instalación para iOS (Safari no dispara beforeinstallprompt)
const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

if (isIos && !isStandalone) {
    const iosBanner = document.createElement('div');
    iosBanner.innerHTML = `
        <div style="
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 12px 16px;
            background: #1e293b;
            color: #f8fafc;
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            text-align: center;
            border-top: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.35);
            z-index: 999;
        ">
            <p style="margin: 0; color: #f8fafc;">📱 Para instalar: Toca <strong style="color: #38bdf8;">Compartir</strong> → <strong style="color: #38bdf8;">Añadir a Inicio</strong></p>
        </div>
    `;
    document.body.appendChild(iosBanner);
}
