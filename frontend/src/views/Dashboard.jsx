import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import useUsers from '../hooks/useUsers';
import api from '../services/Api';
import UserTable from '../components/UserTable';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import '../styles/dashboard.css';

function Dashboard() {
  const { users, loading, error, refetch } = useUsers();

  const [search, setSearch] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [delLoading, setDelLoading] = useState(false);
  const [delError, setDelError] = useState('');

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter((u) =>
      u.nama.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  }, [users, search]);

  async function handleDeleteConfirm() {
    if (!toDelete) return;
    setDelLoading(true);
    try {
      await api.delete(`/users/${toDelete.id}`);
      setToDelete(null);
      refetch();
    } catch (err) {
      setDelError(err.response?.data?.message || 'Gagal menghapus user.');
      setToDelete(null);
    } finally {
      setDelLoading(false);
    }
  }

  function handleEdit(u) {
    navigate(`/update/${u.id}`, { state: { user: u } });
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <div className="dash-header">
        <span className="dash-header-title">DASHBOARD PENGGUNA</span>
        <div className="dash-header-right">
          <span className="dash-greeting">
            Halo, <b>{user?.nama}</b>
          </span>
          <button className="btn-secondary btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dash-body">
        <div className="dash-toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Ketik nama, username, atau email..."
          />
        </div>

        {(error || delError) && (
          <div className="alert alert-error">{error || delError}</div>
        )}

        <UserTable
          users={filteredUsers}
          loading={loading}
          onEdit={handleEdit}
          onDelete={setToDelete}
        />

        {!loading && (
          <p className="dash-count">
            Menampilkan {filteredUsers.length} dari {users.length} pengguna
          </p>
        )}
      </div>

      <Modal
        isOpen={!!toDelete}
        title="Hapus Pengguna"
        message={`Yakin ingin menghapus user "${toDelete?.username}"? Tindakan ini tidak bisa dibatalkan.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setToDelete(null)}
        loading={delLoading}
      />
    </div>
  );
}

export default Dashboard;