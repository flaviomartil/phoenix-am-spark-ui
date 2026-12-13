import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Windows High Contrast support is CSS-only, and jsdom cannot emulate
 * `forced-colors`, so guard the stylesheet contract directly: Switch and
 * Checkbox keep a visible border, checked state and focus ring in system
 * colours, glow is switched off, and no other component is pulled in yet.
 */
const css = readFileSync(join(__dirname, '../styles/controls.css'), 'utf8');
const start = css.indexOf('@media (forced-colors: active)');
const end = css.indexOf('.sp-radio-group {', start);
const block =
  start === -1 ? '' : css.slice(start, end === -1 ? undefined : end);

describe('forced-colors styles (Switch and Checkbox)', () => {
  it('has a forced-colors block scoped to Switch and Checkbox', () => {
    expect(start).not.toBe(-1);
    expect(block).toContain('.sp-switch');
    expect(block).toContain('.sp-checkbox');
    expect(block).not.toContain('.sp-radio-group');
    expect(block).not.toContain('.sp-slider');
  });

  it('uses system colours for borders, checked state and focus', () => {
    expect(block).toContain('CanvasText');
    expect(block).toContain('Highlight');
    expect(block).toContain('ButtonText');
    expect(block).toContain('GrayText');
    // Focus rings.
    expect(block).toMatch(/\.sp-switch__control:focus-visible[^}]*Highlight/);
    expect(block).toMatch(/\.sp-checkbox__input:focus-visible[^}]*Highlight/);
    // Checked states.
    expect(block).toContain("data-state='on'");
    expect(block).toMatch(
      /\.sp-checkbox__input:checked \+ \.sp-checkbox__box[^}]*background: Highlight/
    );
  });

  it('hides glow in forced-colors mode', () => {
    expect(block).toContain('box-shadow: none');
  });
});
