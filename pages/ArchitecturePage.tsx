import React from 'react';
import CodeBlock from '../components/CodeBlock';
import { appData } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { ArchComponentId } from '../types';

interface DiagramNodeProps {
  id: ArchComponentId;
  label: string;
  subLabel?: string;
  className: string;
}

const ArchitecturePage: React.FC = () => {
    const selectedArchComponent = useAppStore((state) => state.selectedArchComponent);
    const setSelectedArchComponent = useAppStore((state) => state.setSelectedArchComponent);

    const selectedData = selectedArchComponent ? appData.config[selectedArchComponent] : null;

    const DiagramNode: React.FC<DiagramNodeProps> = ({ id, label, subLabel, className }) => {
      const isActive = selectedArchComponent === id;
      const baseClasses = 'diagram-node absolute transition-all duration-200 ease-in-out cursor-pointer p-3 rounded-lg shadow-md';
      const activeClasses = 'transform scale-105 shadow-lg bg-sky-500 text-white';
      const inactiveClasses = 'bg-sky-200 text-sky-800 hover:scale-105 hover:shadow-[0_0_15px_rgba(14,165,233,0.4)]';
      
      const specificActiveClass = id === 'worker' ? 'p-4' : '';
      const specificInactiveClass = id === 'worker' ? 'bg-sky-500 text-white p-4' : '';
      
      return (
        <div 
            className={`${baseClasses} ${className} ${isActive ? `${activeClasses} ${specificActiveClass}` : `${inactiveClasses} ${specificInactiveClass}`}`}
            onClick={() => setSelectedArchComponent(id)}
        >
          <h4 className="font-bold">{label}</h4>
          {subLabel && <p className="text-xs">{subLabel}</p>}
        </div>
      )
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Interactive Architecture Explorer</h2>
            <p className="mb-8 text-slate-600">This diagram illustrates the core components of the Vibesdk and their relationships as defined in the `wrangler.toml` configuration file. Click on any component to see its specific configuration details and relevant code snippets. This provides a visual way to understand how services like AI, storage, and application logic connect and interact within the Cloudflare ecosystem.</p>
            
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="relative p-8 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50/50 min-h-[500px] flex items-center justify-center">
                        {/* Diagram Nodes */}
                        <DiagramNode id="worker" label="Vibesdk Worker" subLabel="Main Entrypoint" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center" />
                        <DiagramNode id="ai" label="AI Gateway" className="top-10 left-1/2 -translate-x-1/2" />
                        <DiagramNode id="do" label="Durable Objects" className="top-1/2 -translate-y-[150%] left-10" />
                        <DiagramNode id="r2" label="R2 Buckets" className="top-1/2 -translate-y-[150%] right-10" />
                        <DiagramNode id="kv" label="KV Namespace" className="bottom-10 left-1/4 -translate-x-1/2" />
                        <DiagramNode id="routes" label="Routes" className="bottom-10 right-1/4 translate-x-1/2" />

                        {/* Connection Lines */}
                        <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                            <line x1="50%" y1="50%" x2="50%" y2="88" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                            <line x1="50%" y1="50%" x2="90" y2="35%" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                            <line x1="50%" y1="50%" x2="calc(100% - 90px)" y2="35%" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                            <line x1="50%" y1="50%" x2="25%" y2="calc(100% - 60px)" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                            <line x1="50%" y1="50%" x2="75%" y2="calc(100% - 60px)" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5"/>
                        </svg>
                    </div>
                </div>
                <div className="lg:col-span-1 bg-slate-50 p-6 rounded-lg border border-slate-200 h-full">
                   <h3 className="text-xl font-bold text-slate-800 mb-4">{selectedData?.title || 'Select a Component'}</h3>
                   <div className="text-slate-600 space-y-4">
                       {selectedData ? (
                           <>
                               <p>{selectedData.description}</p>
                               <CodeBlock code={selectedData.code} maxHeight="300px" />
                           </>
                       ) : (
                           <p>Click on a node in the diagram to see its configuration details from the `wrangler.toml` file.</p>
                       )}
                   </div>
                </div>
            </div>
        </div>
    );
};

export default ArchitecturePage;
