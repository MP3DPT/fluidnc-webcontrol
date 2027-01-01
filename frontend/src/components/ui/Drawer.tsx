import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

// A press on any of these is not "clicking away": the rail toggles drawers
// itself, and the modals can be opened from inside one.
const KEEPS_DRAWER_OPEN = '.side-rail, .update-modal-overlay, .tool-dialog-overlay';

/**
 * A panel docked against the side rail, not a centered modal dialog - it
 * overlays the dashboard rather than blocking it, so there's no backdrop.
 * Pressing anywhere outside it closes it (and that press still does whatever
 * it would normally do), as do the rail icon and the X.
 */
export function Drawer({ open, title, onClose, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element;
      if (ref.current?.contains(target) || target.closest(KEEPS_DRAWER_OPEN)) return;
      // Several fields only save on blur, which never reaches them if the
      // drawer unmounts while they're still focused.
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && ref.current?.contains(focused)) focused.blur();
      onClose();
    };

    // Capture phase, so nothing underneath can stop the press from getting here.
    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => document.removeEventListener('pointerdown', handlePointerDown, true);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="drawer" ref={ref}>
      <div className="drawer-header">
        <h2>{title}</h2>
        <button className="icon-button" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
      </div>
      <div className="drawer-content">{children}</div>
    </div>
  );
}
