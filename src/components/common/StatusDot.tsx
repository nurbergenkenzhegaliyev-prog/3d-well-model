import type { WellStatus } from '../../types/well';

const STATUS_CLASS: Record<WellStatus, string> = {
  Active: 'status-dot--active',
  Inactive: '',
  Drilling: 'status-dot--drilling',
  'Shut-in': 'status-dot--shut-in',
};

export function StatusDot({ status }: { status: WellStatus }) {
  return <span className={`status-dot ${STATUS_CLASS[status]}`} aria-hidden="true" />;
}
