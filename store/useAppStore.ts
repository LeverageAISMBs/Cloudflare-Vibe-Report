
import { create } from 'zustand';
import { AppState, AppActions, ArchComponentId } from '../types';
import { generateSummary, generateCodeExplanation } from '../services/geminiService';
import { repoDigest } from '../constants';

const initialAiState = { loading: false, content: '', error: null };

export const useAppStore = create<AppState & AppActions>((set, get) => ({
  selectedArchComponent: 'worker',
  selectedFile: null,
  aiSummary: { ...initialAiState },
  codeExplanation: { ...initialAiState },

  setSelectedArchComponent: (componentId) => set({ selectedArchComponent: componentId }),
  setSelectedFile: (fileData) => {
    set({ selectedFile: fileData });
    if(fileData) {
      get().resetCodeExplanation();
    }
  },
  resetCodeExplanation: () => set({ codeExplanation: {...initialAiState} }),

  fetchAiSummary: async () => {
    set(state => ({ aiSummary: { ...state.aiSummary, loading: true, error: null } }));
    try {
      const summaryText = await generateSummary(repoDigest);
      set({ aiSummary: { loading: false, content: summaryText, error: null } });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      set({ aiSummary: { loading: false, content: '', error: errorMessage } });
    }
  },
  
  fetchCodeExplanation: async () => {
      const selectedFile = get().selectedFile;
      if (!selectedFile || !selectedFile.file.content) return;
      
      set(state => ({ codeExplanation: { ...state.codeExplanation, loading: true, error: null } }));
      try {
        const explanationText = await generateCodeExplanation(selectedFile.name, selectedFile.file.content);
        set({ codeExplanation: { loading: false, content: explanationText, error: null } });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        set({ codeExplanation: { loading: false, content: '', error: errorMessage } });
      }
  }
}));
