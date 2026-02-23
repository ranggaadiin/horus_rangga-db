import '../styles/searchbar.css'

function SearchBar({ value, onChange, placeholder = 'Cari...' }) {
  return (
    <div className="searchbar-wrap">
      <span className="searchbar-label">Cari Pengguna:</span>
      <input
        className="searchbar-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <button type="button" className="btn-primary btn-sm">
        Cari
      </button>
    </div>
  )
}

export default SearchBar