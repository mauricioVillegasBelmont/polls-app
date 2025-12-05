// Types for resultManager module
import type { StepAnswer } from 'stepManager/types';

export interface ResultConfig {
  evaluator?: string | 'default'; // prefetch a js file used for evaluate results
  component?: string | 'default';   // name of the component that use the evaluator
  content: ContentItem[];
}

export interface ContentItem extends DefaultResultProps{
  id: string;
  // [key: string]: string | number;
}

// Import StepAnswer from the main module

export interface ResultEvaluator {
  init: (userAnswers: StepAnswer[]) => string; // Returns the ID of the content to display
}


export interface DefaultResultProps {
  customHtml: string;
  customData: ComponentMap;
}
export type AvailableComponents = {
  Button: React.ComponentType<{ onClick: (value?: string | number) => void; value?: string | number,children: string; className?: string }>;
};
export type ComponentMap = {
  [key: string]: {
    component: keyof AvailableComponents;
    props: Partial<Record<ComponentsKeyProps, ComponentPropValue>>;
  };
};
export type ComponentsKeyProps = 'className' | 'onClick' | 'children' | 'value';
export type ComponentPropValue = string | number | (() => void) | boolean;

export type HandlerArgs = (() => void)| string | number | boolean;
export type Handlers = {
  [key: string]: (...args: HandlerArgs[]) => void;
};
