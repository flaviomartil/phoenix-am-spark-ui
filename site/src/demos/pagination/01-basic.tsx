/** Page numbers with sensible gaps, so twelve pages or twelve hundred both fit. */
import { Pagination } from '@sparkwire/core';

export default function PaginationDemo() {
  return (
    <div dir="rtl">
      <Pagination count={24} defaultPage={6} />
    </div>
  );
}
