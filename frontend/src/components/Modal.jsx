import '../styles/modal.css'

function Modal({ isOpen, title, message, onConfirm, onCancel, loading }) {
  // Kalau tidak open → tidak render apapun ke DOM
  if (!isOpen) return null

  return (
    <div
      className="modal-overlay"
      onClick={onCancel} // klik overlay = batal
    >
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()} // cegah klik di dalam modal menutup modal
      >
        <h3 className="modal-title">{title}</h3>
        <p className="modal-message">{message}</p>

        <div className="modal-actions">
          <button
            className="btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Batal
          </button>
          <button
            className="btn-danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal