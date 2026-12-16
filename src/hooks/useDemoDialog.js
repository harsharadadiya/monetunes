import { createContext, useContext } from 'react';

export const DemoDialogContext = createContext(() => {});

export function useDemoDialog() {
  return useContext(DemoDialogContext);
}
