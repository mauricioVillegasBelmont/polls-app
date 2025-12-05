import { useEffect, useReducer, type ReactNode } from 'react';
import PollContext, {initialPollState} from './Context';
import { pollReducer } from './Reducer';
import { usePollLoadConfig } from 'pollManager/hooks';
import { v4 as uuidv4 } from 'uuid';
import type { PollConfig } from 'pollManager/types';

interface PollProviderProps {
  children: ReactNode;
  configPath: string;
}

const PollProvider = ({ children, configPath='./config.json' }: PollProviderProps) => {
  const [state, dispatch] = useReducer(pollReducer, initialPollState);
  const { loadConfig, loading, error } = usePollLoadConfig();


  useEffect(() => {
    const sanitizeConfig = (config: object) => {
      const initUuid = uuidv4();
      // TODO: VERIFY CONFIG MATCH SCHEMA
      return { ...config, ...{ uuid: initUuid } };
    };
    const fetchConfig = async () => {
      try {
        const configJSON = await loadConfig(configPath);
        if (typeof configJSON === 'object' && configJSON !== null) {
          const config = sanitizeConfig(configJSON);
          dispatch({ type: 'SET_CONFIG', payload: config as Partial<PollConfig> });
        } else {
          throw new Error('Config file is not valid');
        }
      } catch (err) {
        dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
      }
    };
    fetchConfig();
  }, [configPath]);

  // Sync the loading and error states from the hook to the context state
  useEffect(() => {
    dispatch({ type: 'SET_LOADING', payload: loading });
    if (error) {
      dispatch({ type: 'SET_ERROR', payload: error });
    }
  }, [loading, error]);

  return (
    <PollContext.Provider value={{ state, dispatch }}>
      {children}
    </PollContext.Provider>
  );
};

export default PollProvider;