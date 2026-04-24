import React from 'react';

interface QueryWrapperProps {
  isLoading: boolean;
  isError: boolean;
  error?: any;
  children: React.ReactNode;
  loadingMessage?: string;
  errorMessage?: string;
}

export const QueryWrapper = ({
  isLoading,
  isError,
  error,
  children,
  loadingMessage = "Cargando datos...",
  errorMessage = "Hubo un error al conectar con el servidor."
}: QueryWrapperProps) => {
  
  if (isLoading) return <div className="p-10 text-center animate-pulse text-blue-500 font-bold">{loadingMessage}</div>;
  
  if (isError) return (
    <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-red-600">
      <p className="font-bold">{errorMessage}</p>
      {error?.message && <p className="text-xs mt-2 italic">{error.message}</p>}
    </div>
  );

  return <>{children}</>;
};