// Shown when a fetch fails or a city isn't found. `role="alert"` makes
// screen readers announce it immediately.
function ErrorMessage({ message }) {
  return (
    <div className="error" role="alert">
      <span className="error__icon" aria-hidden="true">⚠️</span>
      <p className="error__text">{message}</p>
      <p className="error__hint">Check the spelling and try another city.</p>
    </div>
  )
}

export default ErrorMessage
