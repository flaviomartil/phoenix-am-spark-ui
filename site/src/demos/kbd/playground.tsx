import { Kbd } from '@sparkwire/core/kbd';

export const title = 'Kbd';

export function Controls() {
  return [];
}

export function Preview() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}
