export default function TopBar({ projectName, currentStep, totalSteps, status }) {
  return (
    <div className="top-bar">
      <div className="top-bar__project">{projectName}</div>
      <div className="top-bar__progress">
        Step {currentStep} / {totalSteps}
      </div>
      <div className="top-bar__status">{status}</div>
    </div>
  );
}
