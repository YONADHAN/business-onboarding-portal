import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { QueryProvider } from '@/providers/query_provider';
import { ReduxProvider } from '@/providers/redux_provider';

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => (
  <ReduxProvider>
    <QueryProvider>
      {children}
      <Toaster richColors position="top-center" />
    </QueryProvider>
  </ReduxProvider>
);
