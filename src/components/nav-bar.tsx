import { BackArrowIcon, JBankLogo } from './icons';

interface NavBarProps {
  title: string;
  /** Id of the title, for the screen's `aria-labelledby`. */
  titleId: string;
  /** Shows a back arrow that calls this. */
  onBack?: () => void;
}

/** The green navigation bar at the top of each screen, with the JBank mark on the right. */
export function NavBar({ title, titleId, onBack }: NavBarProps) {
  return (
    <header className="navbar">
      <div className="navbar-row">
        {onBack ? (
          <button type="button" className="navbar-back" onClick={onBack} aria-label="Back">
            <BackArrowIcon />
          </button>
        ) : (
          <span />
        )}
        <h1 id={titleId} className="navbar-title">
          {title}
        </h1>
        <span className="navbar-logo">
          <JBankLogo />
        </span>
      </div>
    </header>
  );
}
