export default function ProofFooter({ checklist, onToggle }) {
  return (
    <div className="proof-footer">
      <div className="proof-footer__title">Proof of Completion</div>
      <div className="proof-checklist">
        {checklist.map((item, index) => (
          <div key={index} className="proof-item" onClick={() => onToggle(index)}>
            <div className={`proof-item__checkbox ${item.checked ? 'proof-item__checkbox--checked' : ''}`} />
            <div className="proof-item__label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
