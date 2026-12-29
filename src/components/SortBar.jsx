
function SortBar({ onSort }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label htmlFor="sortMovies">Sort Movies: </label>

      <select
        id="sortMovies"
        onChange={(e) => onSort(e.target.value)}
        style={{
          padding: '10px',
          borderRadius: '6px',
          marginLeft: '10px',
        }}
      >
        <option value="default">Default</option>
        <option value="high">Highest Rating</option>
        <option value="low">Lowest Rating</option>
        <option value="latest">Latest Release</option>
      </select>
    </div>
  )
}

export default SortBar
