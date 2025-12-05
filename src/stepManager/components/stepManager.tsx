import React, { useState, useEffect, useCallback, useRef } from 'react';
import AnsManager from 'ansManager/components/ansManager';
import {ConfirmButton} from 'gui/components/Buttons';

import { getShuffledAnswers } from 'stepManager/utils';
import type { Step } from 'stepManager/types';
import type { AnswerInput } from 'ansManager/types';

import { Button } from 'gui/components';


import './stepManager.css';


interface StepManagerProps {
  step: Step;
  onSubmit: (answers: AnswerInput[]) => void;
}

const StepManager: React.FC<StepManagerProps> = ({ step, onSubmit }) => {

  const [currentStep, setCurrentStep] = useState<Step | null>(null);
  const [stepAnswers, setStepAnswers] = useState<AnswerInput[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<AnswerInput[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [entranceClass, setEntranceClass] = useState<string>('');
  const [containerLayout, setContainerLayout] = useState<string>('default');
  const [requiresConfirm, setRequiresConfirm] = useState<boolean>(false);
  const [stepCount, setStepCount] = useState<number>(0);
  const prevStepRef = useRef<Step | null>(null);

  const handleAnswerSelect = (answer: AnswerInput) => {
    const max = (currentStep as Step).max || (currentStep as Step).answers.length;
    // If answer is already selected, remove it
    const existingIndex = selectedAnswers.findIndex(a => a.value === answer.value);
    if (existingIndex !== -1) {
      setSelectedAnswers(prev => prev.filter((_, i) => i !== existingIndex));
      return;
    }
    // If we've reached max, remove the first answer
    if (selectedAnswers.length >= max) {
      setSelectedAnswers(prev => [...prev.slice(1), answer]);
    } else {
      setSelectedAnswers(prev => [...prev, answer]);
    }
  };

  const handleSubmit = useCallback(() => {
    // setEntranceClass('animate-exit');
    onSubmit(selectedAnswers);
    handleClear();
  },[onSubmit, selectedAnswers]);

  const handleClear = () => {
    setSelectedAnswers([]);
  };


  // Handle answer selection with min/max constraints
  useEffect(() => {
    if (prevStepRef.current !== step) {
      handleClear();
      setCurrentStep(step);
      setStepCount(prevCount => prevCount + 1);
      setEntranceClass('animate-entrance');
      setContainerLayout(step.layout || 'default');

      const timer = setTimeout(() => {
        setEntranceClass('');
      }, 500);

      prevStepRef.current = step;

      return () => clearTimeout(timer);
    }
  }, [step]);


  useEffect(() => {
    if (!currentStep) return
    const stepAns = getShuffledAnswers(currentStep.answers, (currentStep.shuffle as boolean | number[]));
    setStepAnswers(stepAns);
  }, [currentStep]);



  useEffect(() => {
    if (!currentStep) return
    const min = currentStep.min || 1;
    setRequiresConfirm(selectedAnswers.some(answer =>
      answer.confirm === true || currentStep.type === 'confirm'
    ));
    if (selectedAnswers.length >= min) {
      setShowConfirm(true);
    } else {
      setShowConfirm(false);
    }
    if (selectedAnswers.length >= min && !requiresConfirm) {
      handleSubmit();
    }
  }, [selectedAnswers, currentStep, handleSubmit, requiresConfirm]);

  if (!currentStep) return null;



  return (
    <div className={`step-manager ${entranceClass}`}>
      <div className="question-container">
        <h2 className='h2'>{stepCount} {currentStep.question}</h2>
        {currentStep.info && <p className='info'>{currentStep.info}</p>}
      </div>

      <div className={`answers-container ${containerLayout}`}>
        {stepAnswers.map((answer) => (
          <AnsManager
            key={`${currentStep.step}-${currentStep.thread}-${answer.value}`}
            answer={answer}
            onSelect={handleAnswerSelect}
            isSelected={selectedAnswers.some(a => a.value === answer.value)}
          />
        ))}
      </div>

      {(requiresConfirm && showConfirm) && (
        <div className="grid grid-cols-2 gap-3 py-5 sticky bottom-0 animate-jump">
          <Button
            className ={'reset-button'}
            onClick={handleClear}
            type={'reset'}
          >
            Clear
          </Button>
          <ConfirmButton onClick={handleSubmit} disabled={selectedAnswers.length === 0}>
            Confirm
          </ConfirmButton>
        </div>
      )}
    </div>
  );
};

export default StepManager;