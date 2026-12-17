import type { Well } from '../../types/well';
import { StatusDot } from '../common/StatusDot';

interface SidebarProps {
  wells: Well[];
  selectedWellId: string | null;
  onSelectWell: (id: string) => void;
}

export function Sidebar({ wells, selectedWellId, onSelectWell }: SidebarProps) {
  return (
    <aside className="side-panel side-panel--left">
      <div className="side-panel__header">Objects</div>

      <section className="tree-section">
        <div className="tree-section__title">
          <span>Wells</span>
          <span className="tree-section__count">{wells.length}</span>
        </div>

        <ul className="tree-list">
          {wells.map((well) => {
            const isSelected = well.id === selectedWellId;
            return (
              <li key={well.id}>
                <button
                  type="button"
                  className={`tree-item${isSelected ? ' tree-item--selected' : ''}`}
                  aria-current={isSelected}
                  onClick={() => onSelectWell(well.id)}
                >
                  <StatusDot status={well.status} />
                  <span>{well.name}</span>
                  <span className="tree-item__meta">{well.type}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
