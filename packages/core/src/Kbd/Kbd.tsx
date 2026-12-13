import React from 'react';
import { useDefaults, slot, ClassNames } from '../internal/defaults';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** One or more keys to display (joined by a space). `mod` becomes ⌘ on Apple platforms, Ctrl elsewhere. */
  keys?: string[];
  /** Default `medium`. */
  size?: 'small' | 'medium';
  /** Extra class names for the component's inner parts, keyed by part name. */
  classNames?: ClassNames<'root'>;
}

function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);
}

function mapKeyToken(token: string, apple: boolean): string {
  const lower = token.toLowerCase();
  if (lower === 'mod') return apple ? '⌘' : 'Ctrl';
  if (lower === 'meta') return apple ? '⌘' : 'Meta';
  if (lower === 'ctrl' || lower === 'control') return 'Ctrl';
  if (lower === 'alt' || lower === 'option') return apple ? '⌥' : 'Alt';
  if (lower === 'shift') return apple ? '⇧' : 'Shift';
  if (lower === 'enter' || lower === 'return') return apple ? '↵' : 'Enter';
  if (lower === 'backspace') return apple ? '⌫' : 'Backspace';
  if (lower === 'delete' || lower === 'del') return apple ? '⌦' : 'Delete';
  if (lower === 'escape' || lower === 'esc') return 'Esc';
  if (lower === 'tab') return 'Tab';
  if (lower === 'arrowup' || lower === 'up') return '↑';
  if (lower === 'arrowdown' || lower === 'down') return '↓';
  if (lower === 'arrowleft' || lower === 'left') return '←';
  if (lower === 'arrowright' || lower === 'right') return '→';
  if (lower === 'space') return 'Space';
  if (token.length === 1) return token.toUpperCase();
  // Capitalize first letter for common words
  return token.length > 0 ? token.charAt(0).toUpperCase() + token.slice(1) : token;
}

/**
 * A small label for a keyboard key or shortcut, shown as a `<kbd>` element.
 *
 * Use `children` to render custom key text, or `keys` to render a shortcut
 * sequence; `mod` maps to ⌘ on Apple platforms and Ctrl elsewhere.
 *
 * Style hooks: `.sp-kbd[data-size]`.
 */
export function Kbd(inProps: KbdProps) {
  const { keys, size = 'medium', className, classNames, children, ...rest } = useDefaults('Kbd', inProps);
  const apple = isApplePlatform();
  let content: React.ReactNode = children;
  if (keys && keys.length > 0) {
    content = keys.map((k) => mapKeyToken(k, apple)).join(' ');
  }
  return (
    <kbd
      className={slot('sp-kbd', classNames, 'root', className)}
      data-size={size}
      {...rest}
    >
      {content}
    </kbd>
  );
}
