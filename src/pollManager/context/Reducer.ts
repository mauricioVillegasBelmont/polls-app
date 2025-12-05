import type { PollAction, PollState } from 'pollManager/types';
// import { act } from 'react';


// Reducer
export const pollReducer = (state: PollState, action: PollAction): PollState => {
  switch (action.type) {
    case 'SET_CONFIG':{
      return {
        ...state,
        ...action.payload,
        error: null
      };
    }
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      }
    case 'STORE_PROGRESS':{
      const { userAnswers } = action.payload;
      return {
        ...state,
        userAnswers: userAnswers,
      };
    }

    case 'UPDATE_STEP':{
      const {
        currentStep,
        currentThread,
        userProgress,
      } = action.payload;
      return {
        ...state,
        currentStep: currentStep,
        currentThread: currentThread,
        userProgress: userProgress,
      }
    }
    case 'ADD_THREAD':{
      const { userThreads } = state;
      return{
        ...state,
        userThreads: userThreads.add(action.payload),
      }
    }
    case 'FINISH_QUIZ':
      return {
        ...state,
        finish: true,
      };
    case 'USER_SUBMIT':
      return state;
    default:
      return state;
  }
};