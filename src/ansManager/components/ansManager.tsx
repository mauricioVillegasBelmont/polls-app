import React from 'react';
import type { AnswerInput } from 'ansManager/types';
import { Button } from 'gui/components';

interface AnsManagerProps {
  answer: AnswerInput;
  onSelect: (answer: AnswerInput) => void;
  isSelected: boolean;
}

const AnsManager: React.FC<AnsManagerProps> = ({ answer, onSelect, isSelected }) => {
  // Determine component type from answer properties
  const componentType = answer.type || 'button';

  // Handle selection
  const handleClick = () => {
    onSelect(answer);
  };

  // Special component: button with inline text input


  return (
    <Button
      className={`gui-button ${isSelected ? 'active' : ''}`}
      onClick={handleClick}
      value={answer.value as string}
      type={componentType as 'button'}
    >
      {answer.text}
    </Button>
  );
};

export default AnsManager;