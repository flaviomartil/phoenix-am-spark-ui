/** Status badges in a table column make each row's state scannable at a glance. */
import { Badge, DataTable } from '@sparkwire/core';

const rows = [
  { id: 1, invoice: 'INV-2041', customer: 'Asha Patel', amount: 12400, status: 'Paid' },
  { id: 2, invoice: 'INV-2042', customer: 'Rohan Shah', amount: 3200, status: 'Pending' },
  { id: 3, invoice: 'INV-2043', customer: 'Meera Joshi', amount: 8900, status: 'Overdue' },
  { id: 4, invoice: 'INV-2044', customer: 'Kabir Singh', amount: 15750, status: 'Paid' },
];

const tone = { Paid: 'success', Pending: 'warning', Overdue: 'error' } as const;

export default function StatusColumn() {
  return (
    <DataTable
      aria-label="Invoices"
      data={rows}
      pageSize={0}
      searchable={false}
      columns={[
        { key: 'invoice', header: 'Invoice' },
        { key: 'customer', header: 'Customer' },
        {
          key: 'status',
          header: 'Status',
          cell: (r) => (
            <Badge tone={tone[r.status as keyof typeof tone]} variant="soft" led>
              {r.status}
            </Badge>
          ),
        },
        { key: 'amount', header: 'Amount', cell: (r) => `₹${r.amount.toLocaleString('en-IN')}` },
      ]}
    />
  );
}
