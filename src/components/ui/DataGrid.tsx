import React from 'react';

interface DataGridProps {
  children: React.ReactNode;
  title?: string;
  columns?: 2 | 3 | 4;
}

export const DataGrid = ({ children, title, columns = 4 }: DataGridProps) => {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  return (
    <section className="w-full">
      {title && <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">{title}</h2>}
      <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
        {children}
      </div>
    </section>
  );
};