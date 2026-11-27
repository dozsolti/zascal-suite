import { useRef } from "react";

export function useSwipable(onSwipe: (dir: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);

  function onTouchStart(e: React.TouchEvent) {
    const selection = window.getSelection();

    if (selection && !selection.isCollapsed) {
      start.current = null;
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;

    start.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (!start.current) return;

    const selection = window.getSelection();

    if (selection && !selection.isCollapsed) {
      start.current = null;
      return;
    }

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.current.x;
    const dy = touch.clientY - start.current.y;

    start.current = null;

    // Ignore vertical scrolling and small movements
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.3) {
      return;
    }

    if (dx < 0) {
      onSwipe(1);
    }

    if (dx > 0) {
      onSwipe(-1);
    }
  }

  const onTouchCancel = () => {
    start.current = null;
  };

  return {
    onTouchStart,
    onTouchEnd,
    onTouchCancel,
  };
}
