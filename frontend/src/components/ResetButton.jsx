function ResetButton({ onClick, label, className = '' }) {
  return (
    <button
      type="button"
      className={`view-toggle-button reset-button ${className}`.trim()}
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="5" y1="5" x2="5" y2="19" />
        <polygon points="19 5 10 12 19 19" fill="currentColor" stroke="none" />
      </svg>
    </button>
  );
}

export default ResetButton;
