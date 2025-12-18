import { useEffect, useState } from 'react';

const useProctoring = (onTerminate) => {
  const [warnings, setWarnings] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(true); // Default true anukundam

  useEffect(() => {
    // 1. Tab Switch Detection
    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerWarning("Tab switching is not allowed!");
      }
    };

    // 2. Full Screen Exit Detection
    const handleFullScreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullScreen(false); // Screen Block Cheyadaniki
        triggerWarning("You cannot exit full screen mode!");
      } else {
        setIsFullScreen(true); // Back to normal
      }
    };

    // 3. Disable Right Click
    const handleContextMenu = (e) => e.preventDefault();

    // 4. Disable Copy/Paste Keys
    const handleKeyDown = (e) => {
        if ((e.ctrlKey && e.key === 'c') || (e.ctrlKey && e.key === 'v') || (e.metaKey && e.key === 'c')) {
            e.preventDefault();
            triggerWarning("Copy-Paste is disabled!");
        }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullScreenChange);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullScreenChange);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [warnings]);

  const triggerWarning = (msg) => {
    const newCount = warnings + 1;
    setWarnings(newCount);
    
    // Alert user
    alert(`WARNING ${newCount}/3: ${msg}`);

    if (newCount >= 3) {
      onTerminate();
    }
  };

  // Return warnings count AND fullscreen status
  return { warnings, isFullScreen };
};

export default useProctoring;