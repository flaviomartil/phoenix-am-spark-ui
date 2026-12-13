/** An edit form in a drawer lets people update details without leaving the current page. */
import { useState } from 'react';
import { Button, Drawer, Textfield } from '@sparkwire/core';

export default function EditForm() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Asha Patel');
  const [role, setRole] = useState('Product Designer');

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>Edit profile</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Edit profile"
        description="Update the team member's details."
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Save changes</Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <Textfield label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <Textfield label="Role" value={role} onChange={(e) => setRole(e.target.value)} />
        </div>
      </Drawer>
    </>
  );
}
