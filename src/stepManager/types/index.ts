// Types for StepManager module
import type { AnswerInput } from 'ansManager/types';

// StepManager specific types
export interface StepManagerState {
  visibleStep: number;       // numero de step respondidos por el usuario + 1
  showConfirm: boolean;      // muestra el boton de confirmacion | default: false
  steps: Step[];            // Array de steps
}

export interface ComponentContextState {
  userInputs: AnswerInput[];
  canSubmit: boolean;
}


export interface Step {
  step: number;
  thread: string;                 // default: "main"
  question: string;
  answers: AnswerInput[];         // Array de respuestas/componentes

  info?: string;
  type?: "default" | "confirm";   // default: "default"
  component?: string;             // default: "default"

  min?: number;                   // default: 1
  max?: number;                   // default: max>min || min
  shuffle?: number[] | boolean;   // default: false

  classes?: string;
  layout?: string;
}





export interface StepAnswer {
  value: string | number | string[] | number[]; // Valores extraidos de los "userInputs"
  question: string;         // Copia de step.question
  stepType: string;         // Copia de step.type
  thread_setter?: string | string[]; // Valores extraidos de los "userInputs"
  step_setter?: number;     // Valores extraidos de los "userInputs"
}