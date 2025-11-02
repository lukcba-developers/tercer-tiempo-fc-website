import React, { useState, useEffect } from 'react';
import useAnalytics from '../hooks/useAnalytics';
import './InstallPWA.css';

/**
 * Banner para instalar la PWA
 * Aparece solo cuando el navegador soporta instalación
 */
const InstallPWA = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    // Verificar si ya está instalado
    const isInstalled =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (isInstalled) {
      return;
    }

    // Verificar si ya se mostró y el usuario rechazó
    const dismissed = localStorage.getItem('pwa-install-dismissed');
    if (dismissed) {
      return;
    }

    // Escuchar evento beforeinstallprompt
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);

      // Mostrar banner después de 10 segundos
      setTimeout(() => {
        setShowBanner(true);
        trackEvent('pwa_install_prompt_shown', {
          event_category: 'pwa',
          event_label: 'install_banner_shown',
        });
      }, 10000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Escuchar instalación exitosa
    window.addEventListener('appinstalled', () => {
      console.log('[PWA] App installed successfully');
      setShowBanner(false);
      setDeferredPrompt(null);
      trackEvent('pwa_installed', {
        event_category: 'pwa',
        event_label: 'installation_success',
      });
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, [trackEvent]);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      return;
    }

    trackEvent('pwa_install_clicked', {
      event_category: 'pwa',
      event_label: 'install_button_clicked',
    });

    deferredPrompt.prompt();

    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.log('[PWA] User accepted installation');
      trackEvent('pwa_install_accepted', {
        event_category: 'pwa',
        event_label: 'user_accepted',
      });
    } else {
      console.log('[PWA] User dismissed installation');
      trackEvent('pwa_install_dismissed', {
        event_category: 'pwa',
        event_label: 'user_dismissed',
      });
    }

    setDeferredPrompt(null);
    setShowBanner(false);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    // Recordar que el usuario rechazó (por 7 días)
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());

    trackEvent('pwa_banner_dismissed', {
      event_category: 'pwa',
      event_label: 'banner_closed',
    });
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="install-pwa-banner" role="dialog" aria-live="polite">
      <button className="install-pwa-close" onClick={handleDismiss} aria-label="Cerrar banner">
        ×
      </button>

      <div className="install-pwa-icon">⚽</div>

      <div className="install-pwa-content">
        <div className="install-pwa-title">Instalá la App</div>
        <div className="install-pwa-text">Acceso rápido, notificaciones y modo offline</div>

        <div className="install-pwa-actions">
          <button className="install-pwa-button" onClick={handleInstall}>
            Instalar
          </button>
          <button className="install-pwa-dismiss" onClick={handleDismiss}>
            Ahora no
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallPWA;
