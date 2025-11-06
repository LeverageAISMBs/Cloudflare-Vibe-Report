import React from 'react';
import CodeBlock from '../components/CodeBlock';
import FileBrowser from '../components/FileTree';
import Loader from '../components/Loader';
import { appData } from '../constants';
import { useAppStore } from '../store/useAppStore';

declare const marked: { parse: (text: string) => string };

const FilesPage: React.FC = () => {
    const selectedFile = useAppStore((state) => state.selectedFile);
    const codeExplanation = useAppStore((state) => state.codeExplanation);
    const fetchCodeExplanation = useAppStore((state) => state.fetchCodeExplanation);
    const hasBeenTriggered = codeExplanation.content || codeExplanation.loading || codeExplanation.error;

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Repository File Browser</h2>
            <p className="mb-8 text-slate-600">Explore the Vibesdk repository's file structure. Click on directories to expand them and click on individual files to view their content. This allows you to inspect key configuration files and source code directly without leaving this report. The file content will appear in the panel on the right.</p>
            
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 h-[600px] overflow-y-auto bg-slate-50 p-4 rounded-lg border border-slate-200">
                   <FileBrowser treeData={appData.fileTree} />
                </div>
                <div className="lg:col-span-2">
                   <div className="h-[600px] flex flex-col">
                     {selectedFile && selectedFile.file.content ? (
                        <CodeBlock code={selectedFile.file.content} maxHeight="100%">
                            <button
                                onClick={() => fetchCodeExplanation()}
                                disabled={codeExplanation.loading}
                                className="absolute top-2 right-[4.5rem] bg-sky-400 hover:bg-sky-500 text-white font-sans text-xs font-bold py-1 px-2 rounded transition-colors duration-200 z-10 disabled:bg-sky-200"
                            >
                                ✨ Explain
                            </button>
                        </CodeBlock>
                     ) : (
                        <div className="flex items-center justify-center h-full bg-slate-100 border border-slate-200 rounded-lg text-slate-500">
                          Select a file from the list to view its content.
                        </div>
                     )}
                   </div>
                   {selectedFile && hasBeenTriggered && (
                       <div className="mt-4">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">✨ AI Code Explanation</h3>
                            {codeExplanation.loading && <Loader text="Analyzing code..." />}
                            {codeExplanation.error && <div className="text-red-500 bg-red-50 p-4 rounded-lg border border-red-200">{codeExplanation.error}</div>}
                            {codeExplanation.content && (
                                <div 
                                    className="text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-200 prose max-w-none"
                                    dangerouslySetInnerHTML={{ __html: marked.parse(codeExplanation.content) }}
                                />
                            )}
                       </div>
                   )}
                </div>
            </div>
        </div>
    );
};

export default FilesPage;
