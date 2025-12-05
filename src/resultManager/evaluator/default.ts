import type { StepAnswer } from '../../pollManager/types';
import type { ResultEvaluator } from '../types';

// Default evaluator implementation
class DefaultResultEvaluator implements ResultEvaluator {
  init(userAnswers: StepAnswer[]): string {
    // This is a simple example that returns the first content ID
    // In a real implementation, this would analyze the answers to determine the appropriate result
    console.log('Evaluating answers:', userAnswers);

    // For now, just return a default ID
    // In a real implementation, you would analyze the answers and return the appropriate content ID
    if (userAnswers.length > 0) {
      // Example logic: return an ID based on the first answer
      return `result-${userAnswers[0].value}`;
    }

    return 'default-result';
  }
}

// Export the evaluator function
export const init = (userAnswers: StepAnswer[]): string => {
  const evaluator = new DefaultResultEvaluator();
  return evaluator.init(userAnswers);
};

export default DefaultResultEvaluator;