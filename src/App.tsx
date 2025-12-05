import React, { useState, useEffect } from 'react';
import { usePollManager , type calculateNextStepArgs } from 'pollManager/hooks';

import { default as StepManager } from 'stepManager/components/stepManager';
import { getSegmentFromUrl, isSegmentAllowed } from 'pollManager/utils';
import ProgressBar from 'gui/components/ProgressBar';
import { DefaultResult } from 'resultManager/components';

import type { Step } from 'stepManager/types';
import type { AnswerInput } from 'ansManager/types';
import type { ComponentMap } from 'resultManager/types';

// Main App component
const App: React.FC = () => {

  // const [selectedResultId, setSelectedResultId] = useState<string | null>(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [currentStepData, setCurrentStepData] = useState<Step | null>(null);
  const [allowSubmit, setAllowSubmit] = useState<boolean>(false);

  const {
    allowedSegments,
    currentStep,
    userProgress,
    loading,
    error,
    steps,
    // userThreads,
    // currentThread,
    finish,

    getCurrentStepData,
    addThread,
    calculateNextStep,
    updateStep,
    finisQuiz,
    // storeUserAns,
    // totalSteps,
    // calculateThread,
  } = usePollManager();
  // Initialize the poll when config is loaded
  useEffect(() => {
    const segment = getSegmentFromUrl();
    if (!isSegmentAllowed(segment, allowedSegments)) {
      return console.error('Segment not allowed');
    }
    setAllowSubmit(true)

  }, [allowedSegments, steps]);

  useEffect(() => {
    if(!currentStep) return;
    const currStep  = getCurrentStepData()
    setCurrentStepData(currStep as Step)

  }, [currentStep, getCurrentStepData]);

  useEffect(() => {
    setIsQuizFinished(finish)
  }, [finish]);


  // Handle step submission
  const handleSubmit = (answers: AnswerInput[]) => {
    if (isQuizFinished || loading || error || answers.length === 0) {
      return;
    }
    const stepSeter:calculateNextStepArgs = {step_setter:null}
    answers.forEach((answer) => {
      if(answer.thread_setter) {
        if( Array.isArray(answer.thread_setter) ){
          answer.thread_setter.forEach(thread => {
            addThread(thread)
          });
        }else{
          addThread(answer.thread_setter)
        }
      }
      if(answer.to_step) stepSeter.step_setter = answer.to_step
    })

    if(allowSubmit){
      // TODO: Submit to backend
      console.log('submit to backend')
    }

    const nextStep = calculateNextStep(stepSeter)
    if(!nextStep) return finisQuiz()
    updateStep(nextStep)
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Get the current step

  const customHtml = "<p>element 2 {{ComponentIdentifier}}</p>";
  const customData: ComponentMap = {
    ComponentIdentifier: {
      component: 'Button',
      props: {
        onClick: "clickHandler",
        value: "perris",
        children: "Click me!",
      }
    }
  };


  return (
    <div className="poll-app">
      {!isQuizFinished ? (
        <>
          <ProgressBar
            progress={userProgress}
          />

          {currentStepData && (
            <StepManager
              step={currentStepData}
              onSubmit={handleSubmit}
            />
          )}

        </>
      ) : (
        // Show results when quiz is finished
        <div className="results-container">
          <p>results</p>
          <DefaultResult
            customHtml={customHtml}
            customData={customData}
          />
        </div>
      )}
    </div>
  );
};

export default App;