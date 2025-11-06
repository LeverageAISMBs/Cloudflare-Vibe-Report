
import React from 'react';

interface LoaderProps {
  text: string;
}

const Loader: React.FC<LoaderProps> = ({ text }) => {
  return (
    <div className="flex items-center space-x-2 text-slate-500">
      <div className="w-4 h-4 rounded-full bg-slate-400 animate-pulse"></div>
      <span>{text}</span>
    </div>
  );
};

export default Loader;
