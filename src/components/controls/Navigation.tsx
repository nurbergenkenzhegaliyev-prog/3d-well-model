import type { CameraView } from '../../types/scene';

interface NavigationProps {
  onSelectView: (view: CameraView) => void;
}

const VIEW_BUTTONS: { view: CameraView; label: string }[] = [
  { view: 'top', label: 'Top View' },
  { view: 'front', label: 'Front View' },
  { view: 'side', label: 'Side View' },
  { view: 'reset', label: 'Reset Camera' },
];

/** Camera preset buttons shown as an overlay on the 3D scene. */
export function Navigation({ onSelectView }: NavigationProps) {
  return (
    <>
      <nav className="navigation" aria-label="Camera views">
        <div className="navigation__label">Camera</div>
        {VIEW_BUTTONS.map(({ view, label }) => (
          <button
            key={view}
            type="button"
            className="navigation__button"
            onClick={() => onSelectView(view)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="navigation__hint">
        LMB: rotate · RMB: pan · Wheel: zoom · Click a well to select
      </div>
    </>
  );
}
