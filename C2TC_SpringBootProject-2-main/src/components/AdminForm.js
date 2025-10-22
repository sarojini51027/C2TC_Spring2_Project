import { useEffect, useState } from 'react';
import './AdminForm.css';

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  const [adminId, setAdminId] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (editingAdmin) {
      setAdminId(editingAdmin.adminId);
      setFullName(editingAdmin.fullName);
      setRole(editingAdmin.role);
      setEmail(editingAdmin.email);
      setPassword(editingAdmin.password);
      setPhoneNumber(editingAdmin.phoneNumber);
      setAddress(editingAdmin.address);
    } else {
      setAdminId('');
      setFullName('');
      setRole('');
      setEmail('');
      setPassword('');
      setPhoneNumber('');
      setAddress('');
    }
  }, [editingAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const admin = { adminId, fullName, role, email, password, phoneNumber, address };

    try {
      const url = editingAdmin
        ? `http://localhost:8080/admins/${adminId}`
        : 'http://localhost:8080/admins';
      const method = editingAdmin ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admin),
      });

      fetchAdmins();
      setEditingAdmin(null);
    } catch (error) {
      console.error('Error saving admin:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? 'Edit Shop Owner' : 'Add Shop Owner'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={adminId}
          onChange={(e) => setAdminId(e.target.value)}
          placeholder="Admin ID"
          required
          disabled={!!editingAdmin}
        />
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          required
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role (e.g., Manager)"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Phone Number"
          required
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          required
        />
        <button type="submit">
          {editingAdmin ? 'Update Owner' : 'Add Owner'}
        </button>
      </form>
    </div>
  );
};

export default AdminForm;
