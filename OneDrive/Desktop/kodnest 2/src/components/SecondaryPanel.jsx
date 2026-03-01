import Button from './Button';
import PromptBox from './PromptBox';

export default function SecondaryPanel({ 
  stepExplanation, 
  promptContent,
  onCopy,
  onBuild,
  onSuccess,
  onError,
  onScreenshot
}) {
  return (
    <div className="panel">
      <div className="panel__section">
        <div className="panel__heading">Step Explanation</div>
        <p className="panel__text">{stepExplanation}</p>
      </div>

      <div className="panel__section">
        <div className="panel__heading">Prompt</div>
        <PromptBox content={promptContent} />
        <div className="btn-group">
          <Button variant="secondary" onClick={onCopy}>Copy</Button>
          <Button variant="primary" onClick={onBuild}>Build in Lovable</Button>
        </div>
      </div>

      <div className="panel__section">
        <div className="panel__heading">Actions</div>
        <div className="btn-group">
          <Button variant="secondary" onClick={onSuccess}>It Worked</Button>
          <Button variant="secondary" onClick={onError}>Error</Button>
          <Button variant="secondary" onClick={onScreenshot}>Add Screenshot</Button>
        </div>
      </div>
    </div>
  );
}
