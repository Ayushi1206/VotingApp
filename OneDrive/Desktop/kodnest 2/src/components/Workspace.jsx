export default function Workspace({ primary, secondary }) {
  return (
    <div className="workspace">
      <div className="workspace__primary">{primary}</div>
      <div className="workspace__secondary">{secondary}</div>
    </div>
  );
}
