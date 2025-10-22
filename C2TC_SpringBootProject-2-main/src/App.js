import { useEffect, useState } from 'react';
import './App.css';
import AdminForm from './components/AdminForm';
import AdminList from './components/AdminList';

const App = () => {
  const [admins, setAdmins] = useState([]);
  const [editingAdmin, setEditingAdmin] = useState(null);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const response = await fetch('http://localhost:8080/admins');
      const data = await response.json();
      setAdmins(data);
    } catch (error) {
      console.error('Error fetching admins:', error);
    }
  };

  return (
    <div className="App">
      <h1>🏬 Shopping Mall Management System</h1>
      <div className='chn'>
        <AdminForm
        fetchAdmins={fetchAdmins}
        editingAdmin={editingAdmin}
        setEditingAdmin={setEditingAdmin}
      />
      <AdminList
        admins={admins}
        fetchAdmins={fetchAdmins}
        setEditingAdmin={setEditingAdmin}
      />
      </div>
    </div>
  );
};

export default App;
