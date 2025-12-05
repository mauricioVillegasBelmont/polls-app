import React from 'react';
import { renderCustomHtml } from 'resultManager/utils';
import { ButtonRDV } from 'src/gui/components';

import type{ DefaultResultProps, AvailableComponents, Handlers, HandlerArgs } from 'resultManager/types';


export const DefaultResult: React.FC<DefaultResultProps> = ({ customHtml, customData }) => {
  const handlers:Handlers ={
    clickHandler: (value:HandlerArgs)=>{
      console.log(`click`)
      console.log({value})
    }
  }
  const availableComponents: AvailableComponents = {
    Button: ({ onClick, value, children, className = "button-cta" }) => (
      <ButtonRDV className={className} onClick={onClick} value={value}>
        {children}
      </ButtonRDV>
    ),
  };
  const renderedContent = renderCustomHtml(customHtml, customData, handlers, availableComponents);

  return (
    <div className="result-container">
      <p>Perro</p>
      <div>{renderedContent}</div>
    </div>
  );
};
