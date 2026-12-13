/** A deep location path collapses to keep navigation compact while preserving context. */
import { Breadcrumbs } from '@sparkwire/core';

export default function LongPath() {
  return (
    <Breadcrumbs
      maxItems={4}
      items={[
        { label: 'Home', href: '#home' },
        { label: 'Projects', href: '#projects' },
        { label: 'Sparkwire', href: '#projects-sparkwire' },
        { label: 'Design system', href: '#design-system' },
        { label: 'Components', href: '#components' },
        { label: 'Breadcrumbs' },
      ]}
    />
  );
}
