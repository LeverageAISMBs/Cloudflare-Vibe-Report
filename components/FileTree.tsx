
import React, { useState } from 'react';
import { FileNode } from '../types';
import { useAppStore } from '../store/useAppStore';

interface FileTreeProps {
  treeData: { [key: string]: FileNode };
}

const FileTreeItem: React.FC<{ name: string; node: FileNode }> = ({ name, node }) => {
  const [isOpen, setIsOpen] = useState(false);
  const setSelectedFile = useAppStore(state => state.setSelectedFile);
  const selectedFile = useAppStore(state => state.selectedFile);

  const isSelected = selectedFile?.name === name && selectedFile?.file === node;

  if (node.type === 'folder') {
    return (
      <li className="my-1">
        <span
          className="font-medium cursor-pointer p-1 rounded flex items-center hover:bg-slate-200"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{isOpen ? '📂' : '📁'}</span>
          <span className="ml-2">{name}</span>
        </span>
        {isOpen && node.children && (
          <ul className="pl-4 border-l border-slate-300 ml-2">
            <FileTree fileTreeData={node.children} />
          </ul>
        )}
      </li>
    );
  }

  return (
    <li className="my-1">
      <span
        className={`cursor-pointer p-1 rounded flex items-center hover:bg-slate-200 ${isSelected ? 'bg-sky-100' : ''}`}
        onClick={() => setSelectedFile({ name, file: node })}
      >
        <span>📄</span>
        <span className="ml-2">{name}</span>
      </span>
    </li>
  );
};

const FileTree: React.FC<{ fileTreeData: { [key: string]: FileNode } }> = ({ fileTreeData }) => {
  return (
    <ul>
      {Object.entries(fileTreeData).map(([name, node]) => (
        <FileTreeItem key={name} name={name} node={node} />
      ))}
    </ul>
  );
};

const FileBrowser: React.FC<FileTreeProps> = ({ treeData }) => {
  return (
    <div className="text-sm">
      <FileTree fileTreeData={treeData} />
    </div>
  );
};


export default FileBrowser;
