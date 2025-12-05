import type { Step } from 'stepManager/types';
import type { AnswerInput } from 'ansManager/types';

// Validate answers based on min/max constraints
export const validateAnswers = (answers: AnswerInput[], min: number = 1, max?: number): boolean => {
  const count = answers.length;
  const actualMax = max || answers.length; // Default to length if max is not specified

  return count >= min && count <= actualMax;
};

// Check if a step should show confirm based on type and answers
export const shouldShowConfirm = (step: Step, selectedAnswers: AnswerInput[]): boolean => {
  // Step requires confirmation
  if (step.type === 'confirm') return true;

  // Any selected answer has confirm property
  if (selectedAnswers.some(answer => answer.confirm)) return true;

  // If min and max constraints are met
  const min = step.min || 1;
  const max = step.max || step.answers.length;
  return selectedAnswers.length >= min && selectedAnswers.length <= max;
};

// Get the next step based on step_setter or to_step
export const getNextStep = (currentStep: number, selectedAnswers: AnswerInput[]): number => {
  // Check if any selected answer has a step_setter
  for (const answer of selectedAnswers) {
    if (answer.to_step) {
      return answer.to_step; // Jump to specific step
    }
  }

  // Default: go to next step
  return currentStep + 1;
};

// Apply shuffle to answers if needed
export const getShuffledAnswers = (answers: AnswerInput[], shuffle: boolean | number[]): AnswerInput[] => {
  if (!shuffle) return answers;

  const shuffleArray = <T>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  const shuffleSelectedIndices = (options:AnswerInput[], indicesToShuffle:number[]) => {
    const result = [...options];
    const shuffled = shuffleArray(indicesToShuffle.map(i => result[i]));

    indicesToShuffle.forEach((originalIndex, i) => {
      result[originalIndex] = shuffled[i];
    });

    return result;
  }


  if (Array.isArray(shuffle)) {
    // Only shuffle specified indices
    const shufledIndices = shuffleSelectedIndices(answers, shuffle);

    return [...shufledIndices];
  } else if (shuffle === true) {
    // Shuffle all answers
    return [...answers].sort(() => Math.random() - 0.5);
  }

  return answers;
};
