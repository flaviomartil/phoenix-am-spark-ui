/** Render a shortcut sequence; `mod` becomes ⌘ on Mac and Ctrl elsewhere. */
import { Kbd } from '@sparkwire/core/kbd';

export default function KeysProp() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
      <Kbd keys={['mod', 'k']} />
      <Kbd keys={['mod', 'shift', 'p']} />
    </div>
  );
}
