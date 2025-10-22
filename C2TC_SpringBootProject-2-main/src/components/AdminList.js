import './AdminList.css';

const AdminList = ({ admins, fetchAdmins, setEditingAdmin }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/admins/${id}`, { method: 'DELETE' });
      fetchAdmins();
    } catch (error) {
      console.error('Error deleting admin:', error);
    }
  };

  return (
    <div className="admin-list-container">
      <h2>🧾 Shop Owner Records</h2>
      {admins.length === 0 ? (
        <p className="no-data">No shop owners available.</p>
      ) : (
        <div className="admin-grid">
          {admins.map((admin) => (
            <div key={admin.adminId} className="admin-card">
              <div className="admin-details">
                <h3>{admin.fullName}</h3>
                <p><strong>ID:</strong> {admin.adminId}</p>
                <p><strong>Role:</strong> {admin.role}</p>
                <p><strong>Email:</strong> {admin.email}</p>
                <p><strong>Phone:</strong> {admin.phoneNumber}</p>
                <p><strong>Address:</strong> {admin.address}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingAdmin(admin)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(admin.adminId)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminList;
