
// Strict types for structured data from constants
export interface Stats {
  files: number;
  size: string;
  tokens: string;
}

export interface ConfigComponent {
  title: string;
  description: string;
  code: string;
}

export interface FileNode {
  type: 'folder' | 'file';
  content?: string;
  children?: { [key: string]: FileNode };
}

export interface AppData {
  stats: Stats;
  fileTypes: { [key: string]: number };
  config: { [key: string]: ConfigComponent };
  fileTree: { [key: string]: FileNode };
}

// Variable types used throughout the application
export type TabId = 'overview' | 'architecture' | 'customization' | 'files';
export type ArchComponentId = 'worker' | 'ai' | 'do' | 'r2' | 'kv' | 'routes';

// Zustand store types
export interface AiContentState {
    loading: boolean;
    content: string;
    error: string | null;
}

export interface AppState {
    selectedArchComponent: ArchComponentId | null;
    selectedFile: { name: string; file: FileNode } | null;
    aiSummary: AiContentState;
    codeExplanation: AiContentState;
}

export interface AppActions {
    setSelectedArchComponent: (componentId: ArchComponentId | null) => void;
    setSelectedFile: (fileData: { name: string; file: FileNode } | null) => void;
    fetchAiSummary: () => Promise<void>;
    fetchCodeExplanation: () => Promise<void>;
    resetCodeExplanation: () => void;
}
