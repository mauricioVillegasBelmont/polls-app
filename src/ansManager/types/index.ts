export interface AnswerInput {
  text: string;                   // valores requeridos
  value: string | number | {[key:string]: string | number};                  // valores requeridos

  classes?:string;
  layout?:string;
  type?: string;                  // valores requeridos

  component?: string;             // define component "button-inline-text";default value "button"
  to_step?: number;
  thread_setter?: string | string[];
  validation?: keyof ValidityFunctions; // function to check validity
  confirm?: boolean; // set confirm obligatory
  attributes?: {[key: string]: string | string[] | number | number[] | boolean | undefined};
}

export interface ValidityFunctions {
  required?: (value: string | boolean) => boolean;
  minLength?: (value: string) => boolean;
  maxLength?: (value: string) => boolean;
  pattern?: (value: string) => boolean;
}
