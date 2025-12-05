import { useContext } from "react";
import PollContext from 'pollManager/context/Context';

export const usePollContext = () => {
  const context = useContext(PollContext);
  if (!context) {
    throw new Error('usePollContext must be used within a PollProvider');
  }
  return context;
};
