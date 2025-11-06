import React from 'react';
import DoughnutChart from '../components/DoughnutChart';
import Loader from '../components/Loader';
import { appData } from '../constants';
import { useAppStore } from '../store/useAppStore';

// This is a browser global provided by a script tag in index.html
declare const marked: { parse: (text: string) => string };

const OverviewPage: React.FC = () => {
    const { stats, fileTypes } = appData;
    const aiSummary = useAppStore((state) => state.aiSummary);
    const fetchAiSummary = useAppStore((state) => state.fetchAiSummary);
    const hasBeenTriggered = aiSummary.content || aiSummary.loading || aiSummary.error;

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Project Snapshot</h2>
            <p className="mb-8 text-slate-600">This section provides a high-level summary of the Vibesdk repository, including its composition and purpose. The chart on the right visualizes the breakdown of file types, giving you a quick sense of the technologies used. The project itself is a Cloudflare Worker designed as a powerful SDK for building applications, leveraging various Cloudflare services like AI, Durable Objects, R2, and KV storage.</p>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-3">Key Statistics</h3>
                    <ul className="space-y-3">
                        <li className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                            <span className="font-medium">Files Analyzed</span>
                            <span className="font-bold text-sky-600 text-lg">{stats.files}</span>
                        </li>
                        <li className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                            <span className="font-medium">Total Text Size</span>
                            <span className="font-bold text-sky-600 text-lg">{stats.size}</span>
                        </li>
                        <li className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                            <span className="font-medium">Estimated Tokens</span>
                            <span className="font-bold text-sky-600 text-lg">{stats.tokens}</span>
                        </li>
                    </ul>
                    <h3 className="text-xl font-semibold text-slate-800 mt-6 mb-3">Core Purpose</h3>
                    <p className="text-slate-600">The Vibesdk is a comprehensive toolkit for building and deploying complex applications on the Cloudflare network. It provides a structured framework with pre-configured bindings for AI models, persistent storage via Durable Objects, bulk storage with R2, and key-value storage with KV. Its main entrypoint is defined by the `wrangler.toml` file, which orchestrates all these components into a cohesive service.</p>
                    <div className="mt-6">
                        <button onClick={() => fetchAiSummary()} disabled={aiSummary.loading} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 text-base disabled:bg-sky-300 disabled:cursor-not-allowed">
                            <span>✨ Generate AI Summary</span>
                        </button>
                        {hasBeenTriggered && (
                            <div className="mt-4">
                                {aiSummary.loading && <Loader text="Generating summary..." />}
                                {aiSummary.error && <div className="text-red-500 bg-red-50 p-4 rounded-lg border border-red-200">{aiSummary.error}</div>}
                                {aiSummary.content && (
                                    <div 
                                        className="text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-200 prose max-w-none"
                                        dangerouslySetInnerHTML={{ __html: marked.parse(aiSummary.content) }}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <DoughnutChart data={fileTypes} />
            </div>
        </div>
    );
};

export default OverviewPage;
