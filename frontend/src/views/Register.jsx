import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/Api';
import '../styles/auth.css';

const FIELDS = [
  { name: 'nama', label: 'Nama Lengkap', type: 'text', placeholder: 'Nama lengkap kamu' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'email@contoh.com' },
  { name: 'username', label: 'Username', type: 'text', placeholder: 'username' },
  { name: 'password', label: 'Password', type: 'password', placeholder: 'Min. 6 karakter' },
];

function validate(form) {
  const errors = {};

  if (!form.nama.trim()) errors.nama = 'Nama lengkap wajib diisi.';

  if (!form.email.trim()) {
    errors.email = 'Email wajib diisi.';
  } else if (!/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(form.email)) {
    errors.email = 'Format email tidak valid.';
  }

  if (!form.username.trim()) errors.username = 'Username wajib diisi.';

  if (!form.password) {
    errors.password = 'Password wajib diisi.';
  } else if (form.password.length < 6) {
    errors.password = 'Password minimal 6 karakter.';
  }

  return errors;
}

function Register() {
  const [form, setForm] = useState({ nama: '', email: '', username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
    try {
      await api.post('/users/register', form);
      setSuccess('Registrasi berhasil! Mengarahkan ke halaman login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registrasi gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">REGISTRASI AKUN</h2>

        <form onSubmit={handleSubmit} noValidate>
          {FIELDS.map(({ name, label, type, placeholder }) => (
            <div key={name} className="form-group">
              <label htmlFor={name}>{label}</label>
              <input
                id={name}
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className={errors[name] ? 'input-error' : ''}
              />
              {errors[name] && (
                <span className="field-error">{errors[name]}</span>
              )}
            </div>
          ))}

          {apiError && <div className="alert alert-error">{apiError}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={loading}
          >
            {loading ? 'Mendaftarkan...' : 'Registrasi'}
          </button>

          <p className="auth-footer">
            Sudah punya akun?{' '}
            <button
              type="button"
              className="auth-link"
              onClick={() => navigate('/login')}
            >
              Login di sini
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;