import { useCallback } from 'react';

import type { Step, StepAnswer } from 'stepManager/types';
import { usePollContext } from "pollManager/hooks";



export interface StoreUserAnsArgs {
  answers: StepAnswer[];
}
export interface calculateNextStepArgs {
  step_setter: null | number;
}
export interface updateStepArgs {
  currentStep: number,
  currentThread: string,
  userProgress: number,
}



export const usePollManager = ()=>{
  const {
    state,
    dispatch
   } = usePollContext();

  const {
    steps,
    currentStep,
    currentThread,
    userThreads,
    userAnswers,
  } = state;

  const calculateThread = useCallback((nextStep:number):string => {
    const availableThreads = steps.filter((step: Step) =>{
      return step.step == nextStep;
    }).map((step: Step) =>{
      return step.thread;
    })
    const nextThread =  Array.from(userThreads).find((thread: string) =>{
      return availableThreads.includes(thread);
    })
    return nextThread || 'main';
  },[steps, userThreads])

  const totalSteps = (steps.filter(
    (step, index, self)=>index === self.findIndex((t) => t.step === step.step)
  )).length;

  const getCurrentStepData = useCallback(()=>{
    if(steps.length < 1) return
    try{
      const filter = steps.filter((step: Step) =>{
        return step.step == currentStep && step.thread == calculateThread(currentStep);
      })
      if(filter.length === 0) throw new Error('Step not found');
      if(filter.length > 1)  throw new Error(`Quizz missconfig at step: ${currentStep}, thread: ${currentThread}`);
      return filter[0];
    }catch(err){
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message })
    }
  }, [steps, currentStep, currentThread, dispatch, calculateThread]);

  const storeUserAns = useCallback(({
    answers = []
  }: StoreUserAnsArgs) => {
    try{
      dispatch({
        type: 'STORE_PROGRESS',
        payload: {
          userAnswers: [...userAnswers, ...answers],
        }
      })
    }catch(err){
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message })
    }
  }, [userAnswers, dispatch]);

  const addThread = useCallback((thread: string) => {
    if(thread !== 'main') dispatch({ type: 'ADD_THREAD', payload: thread })
  }, [dispatch]);

  const calculateNextStep = useCallback(({
    step_setter = null
  }: calculateNextStepArgs):updateStepArgs|undefined => {
    try{
      let nextStep = currentStep + 1;
      if (step_setter) nextStep = step_setter as number;

      if(nextStep > totalSteps){
        return undefined;
      }

      const nextThread = calculateThread(nextStep);
      return{
        currentStep: nextStep,
        currentThread: nextThread,
        userProgress: (nextStep - 1) / totalSteps,
      }
    }catch(err){
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message })
    }
  }, [currentStep, totalSteps, dispatch, calculateThread]);

  const updateStep = useCallback((payload:updateStepArgs) => {
    dispatch({
      type: 'UPDATE_STEP',
      payload: payload,
    })
  }, [dispatch]);

  const finisQuiz = ()=>{
    dispatch({ type: 'FINISH_QUIZ' })
  }


  return {
    ...state,
    getCurrentStepData,
    totalSteps,
    calculateThread,
    storeUserAns,
    addThread,
    calculateNextStep,
    updateStep,
    finisQuiz,
  }
}