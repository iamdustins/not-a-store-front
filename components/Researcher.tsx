
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // Fix: Make aistudio optional to match existing declarations and avoid modifier mismatch errors.
    aistudio?: AIStudio;
  }
}

const Researcher: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [plantName, setPlantName] = useState('');
  const [size, setSize] = useState('4 inch');
  const [status, setStatus] = useState('Rooted');
  const [results, setResults] = useState<string | null>(null);
  const [sources, setSources] = useState<{title?: string, uri?: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    checkKeyStatus();
  }, []);

  const checkKeyStatus = async () => {
    try {
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } else {
        setHasKey(false);
      }
    } catch (e) {
      setHasKey(false);
    }
  };

  const handleSelectKey = async () => {
    try {
      if (window.aistudio) {
        await window.aistudio.openSelectKey();
        setHasKey(true);
      }
    } catch (err) {
      console.error("Key selection failed", err);
    }
  };

  const runResearch = async () => {
    if (!plantName) return;
    
    setLoading(true);
    setResults(null);
    setSources([]);

    try {
      // Fix: Create instance right before making the call to use latest API key as per guidelines.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `Research current market prices for a ${plantName} in a ${size} pot, state: ${status}. 
      Search PalmStreet, Etsy, eBay, and Plantly. 
      Provide average prices, shipping trends, and a suggested 'Sanctuary Price' for Dustin.
      Use Markdown formatting.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });

      setResults(response.text || "No data found.");

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const extractedSources = chunks
          .map((chunk: any) => chunk.web)
          .filter((web: any) => web && web.uri);
        setSources(extractedSources);
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasKey(false);
        setResults("Error: API Key requires billing for Search Grounding. Ensure your key is from a PAID Google Cloud project.");
      } else {
        setResults("Research Protocol Failed. Check your browser settings (Disable Ad-Blockers) and ensure your API Key is valid.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-8 bg-[#121212] animate-fade-in-up">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="text-[#FF5722] text-xs font-bold uppercase mb-8 flex items-center gap-2 hover:translate-x-[-4px] transition-transform">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
          Exit Researcher Portal
        </button>

        <h1 className="text-4xl font-display text-white mb-2">MARKET RESEARCHER</h1>
        <p className="text-[#A8A29E] mb-12 text-sm uppercase tracking-widest font-bold">Dustin's Internal Pricing Tool</p>

        {!hasKey ? (
          <div className="bg-[#1a1a1a] border-2 border-dashed border-[#FF5722] p-12 text-center mb-12">
            <h3 className="text-white font-display text-xl mb-4 italic">"PROTOCOL INITIALIZATION REQUIRED"</h3>
            <div className="text-[#A8A29E] mb-8 max-w-md mx-auto text-left text-sm space-y-4 font-light">
              <p className="font-bold text-[#FF5722] uppercase text-[10px] tracking-[0.3em]">Owner Setup Guide:</p>
              <ul className="space-y-3">
                <li className="flex gap-2"><span>1.</span> <span>Disable Ad-Blockers (They block the Google Key Selector).</span></li>
                <li className="flex gap-2"><span>2.</span> <span>Enable "Third-Party Cookies" in browser settings.</span></li>
                <li className="flex gap-2"><span>3.</span> <span>Use a <strong>Paid Tier</strong> API Key from Google AI Studio.</span></li>
              </ul>
            </div>
            <button 
              onClick={handleSelectKey}
              className="bg-[#FF5722] text-[#121212] font-display px-8 py-4 uppercase tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_25px_rgba(255,87,34,0.4)]"
            >
              Verify Protocol & Select Key
            </button>
          </div>
        ) : (
          <div className="bg-[#1a1a1a] border border-[#333] p-8 mb-12 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-[#555]">Plant Species</label>
                <input 
                  value={plantName}
                  onChange={e => setPlantName(e.target.value)}
                  placeholder="e.g. Monstera Albo" 
                  className="bg-[#121212] border border-[#333] p-4 text-white outline-none focus:border-[#FF5722] font-mono text-sm" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-[#555]">Pot Size</label>
                <select 
                  value={size}
                  onChange={e => setSize(e.target.value)}
                  className="bg-[#121212] border border-[#333] p-4 text-white outline-none focus:border-[#FF5722] appearance-none cursor-pointer"
                >
                  <option>4 inch</option>
                  <option>6 inch</option>
                  <option>8 inch</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-[#555]">Specimen Status</label>
                <select 
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  className="bg-[#121212] border border-[#333] p-4 text-white outline-none focus:border-[#FF5722] appearance-none cursor-pointer"
                >
                  <option>Rooted</option>
                  <option>Cutting</option>
                  <option>Tissue Culture</option>
                </select>
              </div>
            </div>

            <button 
              onClick={runResearch}
              disabled={loading}
              className="w-full bg-[#FF5722] text-[#121212] font-display py-5 uppercase tracking-[0.3em] hover:bg-white transition-all disabled:opacity-50"
            >
              {loading ? 'SCRAPING MARKET PROTOCOLS...' : 'EXECUTE PRICING ANALYSIS'}
            </button>
          </div>
        )}

        {results && (
          <div className="bg-[#1a1a1a] border border-[#333] p-12 text-[#A8A29E] shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5722]/5 blur-3xl pointer-events-none"></div>
             <div className="font-sans whitespace-pre-wrap leading-relaxed text-sm md:text-base mb-12 prose prose-invert max-w-none">
               {results}
             </div>

             {sources.length > 0 && (
               <div className="mt-8 pt-8 border-t border-[#333]">
                 <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                   <div className="w-2 h-[1px] bg-[#FF5722]"></div> Verifiable Market Sources
                 </h4>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {sources.map((source, index) => (
                     <a 
                       key={index} 
                       href={source.uri} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="flex items-center gap-3 p-4 bg-[#121212] border border-[#222] hover:border-[#FF5722] transition-all group"
                     >
                       <div className="w-1.5 h-1.5 bg-[#FF5722] rounded-full shadow-[0_0_8px_#FF5722]"></div>
                       <span className="text-[#A8A29E] text-[11px] group-hover:text-white truncate font-bold tracking-tight">
                         {source.title || source.uri}
                       </span>
                     </a>
                   ))}
                 </div>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Researcher;
