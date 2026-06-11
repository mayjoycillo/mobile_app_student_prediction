import React, { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';

export default function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      // Prevent browser from automatically showing the prompt
      e.preventDefault();
      // Stash the event so we can trigger it later when the user clicks the button
      setDeferredPrompt(e);
      // Activate the button
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Hide button if they successfully install it
    window.addEventListener('appinstalled', () => {
      setIsInstallable(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // Fallback instruction if they are on a browser that doesn't support the native prompt (like iOS Safari or some desktop browsers)
      alert("To install the native Mobile App: Open this link in Google Chrome on your Android device, tap the browser menu (⋮), and select 'Install app' or 'Add to Home screen'.");
      return;
    }
    
    // Show the native Android install prompt
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstallable(false);
      setDeferredPrompt(null);
    }
  };

  return (
    <button 
      onClick={handleInstallClick}
      className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-full hover:from-blue-700 hover:to-indigo-700 shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all hover:scale-105 active:scale-95"
    >
      <Smartphone className="w-5 h-5" />
      <span className="font-semibold text-sm">Install App</span>
    </button>
  );
}
