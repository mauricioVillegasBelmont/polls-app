// Types for PollManager module
import type { Step, StepAnswer } from 'stepManager/types';

// Actions
interface PollInitConfigAction {
  type: 'SET_CONFIG';
  payload: Partial<PollConfig>;
}
interface PollConfigLoadingAction {
  type: 'SET_LOADING';
  payload: boolean;
}
interface PollConfigErrorAction {
  type: 'SET_ERROR';
  payload: string | null;
}
interface PollConfigClearErrorAction {
  type: 'CLEAR_ERROR';
}
interface AddThreadAction {
  type: 'ADD_THREAD';
  payload: string;
}
interface StoreProgressAction {
  type: 'STORE_PROGRESS';
  payload: Pick<PollUserStatus, 'userAnswers' >;
}
interface UserSubmitAction {
  type: 'USER_SUBMIT';
  payload: UserAnswer;
}
interface UpdateStepAction {
  type: 'UPDATE_STEP';
  payload: Pick<PollUserStatus, 'currentStep' | 'currentThread' | 'userProgress' >;
}
interface FinishQuizAction {
  type: 'FINISH_QUIZ';
}

export type PollAction =
PollInitConfigAction |
PollConfigLoadingAction |
PollConfigErrorAction |
PollConfigClearErrorAction |
AddThreadAction |
StoreProgressAction |
UserSubmitAction |
UpdateStepAction |
FinishQuizAction;


export interface PollContextType{
  state: PollState;
  dispatch: React.Dispatch<PollAction>;
}

export interface PollConfig {
  allowedSegments: string[]; // "all" permite store sin segmento en url | default: ["all"]
  endpoint: string;   // backend storage endpoint, "API endpoint" default value "./service"
  steps: Step[];      // lo utiliza para generar nuevos steps dependiendo del progreso del usuario
  results: Results | null;   // lo utiliza para generar nuevos steps dependiendo del progreso del usuario
}

export interface PollUserStatus{
  uuid: string;               // uuid del usuario
  userSegment: string;        // Segmento del usuario default: "all"
  userProgress: number;       // Progreso numero float entre 0 y 1 (currentStep/totalSteps)
  currentStep: number;        // Step actual inicia en 1
  currentThread: string;      // Thread actual
  userThreads: Set<string>;   // Threads activos del usuario
  userAnswers: StepAnswer[];  // Array de respuestas por step
}

export interface PollState extends PollConfig, PollUserStatus {

  tkPixel: string | string[] | null;  // unused by the moment
  fbPixel: string | string[] | null;  // unused by the moment
  recaptcha: boolean;          // unused by the moment
  loading: boolean;
  error: string | null;
  finish: boolean;
}

export interface UserAnswer extends StepAnswer, Omit<PollUserStatus, 'userAnswers'| 'userThreads'> {
  timestamp: Date;          // dynamic value
}




export interface ResultItem{
  id: string;
  customData:{[key:string]:string|string[]|number|number[]}
  customHtml:string;
}

export interface Results {
  evaluator: string
  component: string;
  content: ResultItem[]
}

