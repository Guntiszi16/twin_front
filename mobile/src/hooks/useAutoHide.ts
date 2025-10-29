import { useEffect, useState } from "react";

export const useAutoHide = (timeout = 3000) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), timeout);
    return () => clearTimeout(timer);
  }, [visible, timeout]);

  const handleInteraction = () => setVisible(true);

  return { visible, handleInteraction };
};