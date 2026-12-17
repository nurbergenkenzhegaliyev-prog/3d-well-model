import { Fragment, type ReactNode } from 'react';
import type { Well } from '../../types/well';
import { getTrajectoryKind, getWellTrajectory } from '../../utils/wellTrajectory';
import { StatusDot } from '../common/StatusDot';

interface ObjectPanelProps {
  well: Well | null;
}

function formatMeters(value: number): string {
  return `${value.toLocaleString('en-US', { maximumFractionDigits: 1 })} m`;
}

interface Property {
  label: string;
  value: ReactNode;
}

function PropertyGroup({ title, properties }: { title: string; properties: Property[] }) {
  return (
    <section className="property-group">
      <h3 className="property-group__title">{title}</h3>
      <dl className="property-list">
        {properties.map((property) => (
          <Fragment key={property.label}>
            <dt>{property.label}</dt>
            <dd>{property.value}</dd>
          </Fragment>
        ))}
      </dl>
    </section>
  );
}

export function ObjectPanel({ well }: ObjectPanelProps) {
  return (
    <aside className="side-panel side-panel--right">
      <div className="side-panel__header">Properties</div>

      {well ? (
        <>
          <h2 className="object-panel__title">{well.name}</h2>
          <div className="object-panel__subtitle">Well · {well.type}</div>

          <PropertyGroup
            title="General"
            properties={[
              { label: 'Object type', value: 'Well' },
              { label: 'Fluid', value: well.type },
              {
                label: 'Status',
                value: (
                  <span className="status-badge">
                    <StatusDot status={well.status} />
                    {well.status}
                  </span>
                ),
              },
              { label: 'Trajectory', value: getTrajectoryKind(getWellTrajectory(well)) },
            ]}
          />

          <PropertyGroup
            title="Wellhead coordinates"
            properties={[
              { label: 'X (easting)', value: formatMeters(well.x) },
              { label: 'Y (northing)', value: formatMeters(well.y) },
              { label: 'Z (surface)', value: formatMeters(well.surfaceZ) },
            ]}
          />

          <PropertyGroup
            title="Depth"
            properties={[
              { label: 'Total depth (MD)', value: formatMeters(well.totalDepth) },
              { label: 'Bottom hole Z', value: formatMeters(well.bottomHoleZ) },
            ]}
          />
        </>
      ) : (
        <div className="side-panel__empty">
          No object selected. Select a well in the object list or in the 3D scene.
        </div>
      )}
    </aside>
  );
}
