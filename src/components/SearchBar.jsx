import { useState } from 'react'

// Owns the text being typed. On submit, it passes the city name up to App
// through the onSearch prop, then clears the box.
function SearchBar({ onSearch }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed === '') return
    onSearch(trimmed)
    setText('')
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        className="search__input"
        type="text"
        value={text}
        placeholder="Search a city…"
        onChange={(event) => setText(event.target.value)}
        aria-label="City name"
      />
      <button className="search__button" type="submit">
        Go
      </button>
    </form>
  )
}

export default SearchBar
