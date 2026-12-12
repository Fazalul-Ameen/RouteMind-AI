export default function LoadingState({ children = 'Loading…' }) {
  return <div className="loading-state" role="status"><span className="spinner" />{children}</div>;
}
