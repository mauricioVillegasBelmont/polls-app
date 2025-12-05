import { createContext } from 'react';
import type { PollContextType, PollState } from 'pollManager/types';

// Initial state
export const initialPollState: PollState = {
  uuid: '',
  allowedSegments: ['all'],
  endpoint: './service',
  userAnswers: [],
  currentStep: 1,
  currentThread: 'main',
  userThreads: new Set(),
  userProgress: 0,
  userSegment: 'all',
  tkPixel: null,
  fbPixel: null,
  recaptcha: false,
  loading: true,
  error: null,
  results: {
    "evaluator": "./default",
    "component": "default",
    "content": []
  },
  steps: [],
  finish: false
};

const initialContext: PollContextType = {
  state: initialPollState, // Use the previously defined initialPollState
  dispatch: () => {},
}

const PollContext = createContext<PollContextType>(initialContext);
export default PollContext;