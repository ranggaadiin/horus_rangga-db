import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import api from '../services/Api';
import '../styles/auth.css';

function validate(form) {
  const errors = {};

  if (!form.nama.trim()) errors.nama = 'Nama lengkap wajib diisi.';

  if (!form.email.trim()) {
    errors.email = 'Email wajib diisi.';
  } else if (!/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(form.email)) {
    errors.email = 'Format email tidak valid.';
  }

  if (!form.username.trim()) errors.username = 'Username wajib diisi.';

  if (form.password && form.password.length < 6) {
    errors.password = 'Password baru minimal 6 karakter.';
  }

  return errors;
}

function UpdateUser() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: state?.user?.nama || '',
    email: state?.user?.email || '',
    username: state?.user?.username || '',
    password: '',
  });
  
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (state?.user) return;

    api.get('/users')
      .then((res) => {
        const found = res.data.find((u) => String(u.id) === id);
        if (found) {
          setForm({ 
            nama: found.nama, 
            email: found.email, 
            username: found.username, 
            password: '' 
          });
        } else {
          setApiError('User tidak ditemukan.');
        }
      })
      .catch(() => setApiError('Gagal memuat data user.'));
  }, [id, state]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    const payload = {
      nama: form.nama,
      email: form.email,
      username: form.username,
    };
    
    if (form.password.trim()) {
      payload.password = form.password;
    }

    try {
      await api.put(`/users/${id}`, payload);
      setSuccess('Data berhasil diperbarui! Kembali ke dashboard...');
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Gagal memperbarui data.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">UPDATE USER</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="nama">Nama Lengkap</label>
            <input
              id="nama"
              name="nama"
              type="text"
              value={form.nama}
              onChange={handleChange}
              className={errors.nama ? 'input-error' : ''}
            />
            {errors.nama && <span className="field-error">{errors.nama}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              className={errors.username ? 'input-error' : ''}
            />
            {errors.username && <span className="field-error">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password Baru
              <span className="label-note">(opsional)</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Kosongkan jika tidak ingin ganti"
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          {apiError && <div className="alert alert-error">{apiError}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="auth-btn-row" style={{ justifyContent: 'center', marginTop: 24 }}>
            <button
              type="submit"
              className="btn-primary"
              style={{ minWidth: 120 }}
              disabled={loading}
            >
              {loading ? 'Menyimpan...' : 'Update'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              style={{ minWidth: 100 }}
              onClick={() => navigate('/dashboard')}
            >
              Kembali
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;