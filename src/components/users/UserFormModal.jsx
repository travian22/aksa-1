import { useState, useEffect } from 'react';
import { Modal, Input, Button } from '../ui';

const ROLES = ['Admin', 'Editor', 'Viewer'];
const STATUSES = ['Active', 'Inactive'];

export default function UserFormModal({ isOpen, onClose, onSubmit, initialData }) {
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Viewer',
    status: 'Active',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        email: initialData.email,
        role: initialData.role,
        status: initialData.status,
      });
    } else {
      setForm({ name: '', email: '', role: 'Viewer', status: 'Active' });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) newErrors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email format.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit User' : 'Add New User'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={form.name}
          onChange={handleChange('name')}
          error={errors.name}
          placeholder="John Doe"
          autoFocus
        />
        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          error={errors.email}
          placeholder="john@example.com"
        />

        {/* Role Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Role
          </label>
          <select
            value={form.role}
            onChange={handleChange('role')}
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
              text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Status Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Status
          </label>
          <select
            value={form.status}
            onChange={handleChange('status')}
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
              text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{isEdit ? 'Save' : 'Add User'}</Button>
        </div>
      </form>
    </Modal>
  );
}
