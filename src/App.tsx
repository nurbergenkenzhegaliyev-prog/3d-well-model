import { useCallback, useMemo, useState } from 'react';
import { Navigation } from './components/controls/Navigation';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ObjectPanel } from './components/panels/ObjectPanel';
import { Scene } from './components/scene/Scene';
import { FIELD } from './data/field';
import { WELLS } from './data/wells';
import { useCamera } from './hooks/useCamera';
import type { ViewMode } from './types/scene';
import './styles/layout.css';

export function App() {
  const [selectedWellId, setSelectedWellId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('surface');
  const { cameraRequest, goToView } = useCamera();

  const selectedWell = useMemo(
    () => WELLS.find((well) => well.id === selectedWellId) ?? null,
    [selectedWellId],
  );

  const clearSelection = useCallback(() => setSelectedWellId(null), []);

  return (
    <div className="app">
      <Header fieldName={FIELD.name} viewMode={viewMode} onViewModeChange={setViewMode} />

      <div className="app-body">
        <Sidebar wells={WELLS} selectedWellId={selectedWellId} onSelectWell={setSelectedWellId} />

        <main className="scene-area">
          <Scene
            wells={WELLS}
            selectedWellId={selectedWellId}
            onSelectWell={setSelectedWellId}
            onClearSelection={clearSelection}
            viewMode={viewMode}
            cameraRequest={cameraRequest}
          />
          <Navigation onSelectView={goToView} />
        </main>

        <ObjectPanel well={selectedWell} />
      </div>
    </div>
  );
}
