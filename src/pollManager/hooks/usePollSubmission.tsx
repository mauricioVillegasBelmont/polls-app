import type { StepAnswer } from "pollManager/types";
import { usePollContext } from "pollManager/hooks";

// Custom hook to manage form submission and API communication
export const usePollSubmission = () => {
  const {
    state:{
      uuid,
      endpoint,
      currentStep,
      currentThread,
      userSegment
    }
  } = usePollContext();

  const submitAnswer = async (answer: StepAnswer) => {
    const payload = {
      uuid,
      question: answer.question,
      value: answer.value,
      currentThread,
      currentStep,
      userSegment,
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await fetch(`${endpoint}/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error submitting answer:', error);
      throw error;
    }
  };

  return { submitAnswer };
};