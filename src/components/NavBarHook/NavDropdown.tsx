import {
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

interface NavDropdownProps {
  label: ReactNode;
  /** Highlights the button, for when one of its pages is open. */
  active?: boolean;
  children: ReactNode;
}

/**
 * A button that shows a list of links and actions. It closes on Escape, on a click outside, when
 * focus moves elsewhere and after choosing an entry.
 */
const NavDropdown = ({ label, active = false, children }: NavDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const contains = (node: EventTarget | null) => !!rootRef.current?.contains(node as Node);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsidePress);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress);
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !isOpen) return;
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  // No relatedTarget means a click on something unfocusable (Safari does this for links and
  // buttons too); the pointer listener above handles the outside ones.
  const handleBlur = (event: FocusEvent) => {
    if (event.relatedTarget && !contains(event.relatedTarget)) setIsOpen(false);
  };

  const handlePanelClick = (event: MouseEvent) => {
    if ((event.target as Element).closest('a, button')) setIsOpen(false);
  };

  return (
    <div className="header__dropdown" ref={rootRef} onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <button
        type="button"
        ref={buttonRef}
        className={`header__pill${active ? ' header__pill--active' : ''}`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => setIsOpen(!isOpen)}
      >
        {label}
      </button>
      {isOpen && (
        <ul id={panelId} className="header__panel" onClick={handlePanelClick}>
          {children}
        </ul>
      )}
    </div>
  );
};

export default NavDropdown;
