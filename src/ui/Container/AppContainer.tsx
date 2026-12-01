import type React from 'react';
type AppContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export const AppContainer = ({
  children,
  className = 'app-container',
}: AppContainerProps) => {
  return <div className={className}>{children}</div>;
};
