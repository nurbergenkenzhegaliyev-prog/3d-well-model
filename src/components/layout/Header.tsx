import type { ViewMode } from '../../types/scene';

interface HeaderProps {
  fieldName: string;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

const VIEW_MODE_OPTIONS: { value: ViewMode; label: string }[] = [
  { value: 'surface', label: 'Surface' },
  { value: 'subsurface', label: 'Subsurface' },
];

export function Header({ fieldName, viewMode, onViewModeChange }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">Oilfield Digital Twin</h1>

      <div className="header__field">
        <span>Field:</span>
        <span className="header__field-name">{fieldName}</span>
      </div>

      <div className="header__spacer" />

      <div className="segmented" role="group" aria-label="View mode">
        {VIEW_MODE_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className="segmented__option"
            aria-pressed={viewMode === option.value}
            onClick={() => onViewModeChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </header>
  );
}
