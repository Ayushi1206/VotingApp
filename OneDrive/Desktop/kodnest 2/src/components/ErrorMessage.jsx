export default function ErrorMessage({ title, message, action }) {
  return (
    <div className="error-message">
      <div className="error-message__title">{title}</div>
      <div className="error-message__text">{message}</div>
      {action && <div className="error-message__action">{action}</div>}
    </div>
  );
}
