import '../styles/table.css'

// Kolom header tabel
const COLUMNS = ['ID', 'Username', 'Nama Lengkap', 'Email', 'Aksi']

function UserTable({ users, loading, onEdit, onDelete }) {

  // State 1: Loading → skeleton
  if (loading) {
    return (
      <div className="table-wrapper">
        <table className="user-table">
          <TableHead />
          <tbody>
            {[...Array(3)].map((_, i) => (
              <tr key={i}>
                {[...Array(5)].map((_, j) => (
                  <td key={j}><div className="skeleton" /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // State 2: Kosong
  if (users.length === 0) {
    return (
      <div className="table-wrapper">
        <p className="table-empty">Tidak ada data pengguna.</p>
      </div>
    )
  }

  // State 3: Ada data
  return (
    <div className="table-wrapper">
      <table className="user-table">
        <TableHead />
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="cell-id">{u.id}</td>
              <td className="cell-username">{u.username}</td>
              <td>{u.nama}</td>
              <td className="cell-email">{u.email}</td>
              <td>
                <div className="cell-actions">
                  <button
                    className="btn-primary btn-sm"
                    onClick={() => onEdit(u)}
                  >
                    Update
                  </button>
                  <button
                    className="btn-danger btn-sm"
                    onClick={() => onDelete(u)}
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TableHead() {
  return (
    <thead>
      <tr>
        {COLUMNS.map((col) => <th key={col}>{col}</th>)}
      </tr>
    </thead>
  )
}

export default UserTable