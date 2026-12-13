/** Show single keys, styled like keyboard caps. */
import { Kbd } from '@sparkwire/core/kbd';

export default function Basic() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <Kbd>Esc</Kbd>
    </div>
  );
}
