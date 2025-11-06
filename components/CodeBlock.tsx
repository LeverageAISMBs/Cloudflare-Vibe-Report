
import React, { useState, useCallback } from 'react';

interface CodeBlockProps {
  code: string;
  maxHeight?: string;
  children?: React.ReactNode;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, maxHeight = '400px', children }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [code]);

  return (
    <div className="relative bg-slate-100 border border-slate-200 rounded-lg p-4 font-mono text-sm text-slate-800 overflow-y-auto" style={{ maxHeight }}>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 bg-slate-300 hover:bg-slate-400 text-slate-800 font-sans text-xs font-bold py-1 px-2 rounded transition-colors duration-200 z-10"
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
      {children}
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
