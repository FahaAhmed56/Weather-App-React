// Shown while we wait for the API. The role/aria attributes let screen
// readers announce that something is loading.
function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" aria-hidden="true"></span>
      <span>Fetching the latest…</span>
    </div>
  )
}

export default Loader
