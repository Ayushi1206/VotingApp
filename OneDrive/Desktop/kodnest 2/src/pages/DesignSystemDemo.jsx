import { useState } from 'react';
import {
  TopBar,
  ContextHeader,
  Workspace,
  Card,
  Button,
  Input,
  ErrorMessage,
  EmptyState,
  SecondaryPanel,
  ProofFooter
} from '../components';

export default function DesignSystemDemo() {
  const [checklist, setChecklist] = useState([
    { label: 'UI Built', checked: false },
    { label: 'Logic Working', checked: false },
    { label: 'Test Passed', checked: true },
    { label: 'Deployed', checked: false }
  ]);

  const handleToggle = (index) => {
    setChecklist(prev => prev.map((item, i) => 
      i === index ? { ...item, checked: !item.checked } : item
    ));
  };

  const primaryContent = (
    <>
      <Card title="Typography Example">
        <h2>This is a heading</h2>
        <p>This is body text demonstrating the clean sans-serif font at 18px with generous line-height. The maximum width is constrained to 720px for optimal readability.</p>
        <p>Every element follows the spacing system: 8px, 16px, 24px, 40px, 64px. Whitespace is intentional.</p>
      </Card>

      <Card title="Button Examples">
        <div className="btn-group">
          <Button variant="primary">Primary Action</Button>
          <Button variant="secondary">Secondary Action</Button>
        </div>
      </Card>

      <Card title="Input Example">
        <Input placeholder="Enter text here" />
      </Card>

      <Card title="Error State Example">
        <ErrorMessage
          title="Connection failed"
          message="The server could not be reached. This might be due to network connectivity."
          action="Check your connection and try again"
        />
      </Card>

      <Card title="Empty State Example">
        <EmptyState
          title="No projects yet"
          message="Create your first project to get started"
          actionLabel="Create Project"
          onAction={() => console.log('Create project')}
        />
      </Card>
    </>
  );

  const secondaryContent = (
    <SecondaryPanel
      stepExplanation="This panel provides context and guidance for each step. Instructions are clear and concise."
      promptContent="Create a landing page with hero section and feature cards"
      onCopy={() => console.log('Copy')}
      onBuild={() => console.log('Build')}
      onSuccess={() => console.log('Success')}
      onError={() => console.log('Error')}
      onScreenshot={() => console.log('Screenshot')}
    />
  );

  return (
    <div className="page-container">
      <TopBar
        projectName="Project Name"
        currentStep={1}
        totalSteps={5}
        status="In Progress"
      />
      <ContextHeader
        title="Design System Reference"
        subtitle="A calm, intentional foundation for building serious B2C products"
      />
      <Workspace primary={primaryContent} secondary={secondaryContent} />
      <ProofFooter checklist={checklist} onToggle={handleToggle} />
    </div>
  );
}
