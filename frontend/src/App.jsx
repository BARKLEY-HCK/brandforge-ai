import React, { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({
    businessName: '',
    industry: '',
    description: '',
    targetAudience: '',
    tone: 'Professional'
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/generate-brand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      alert("Error connecting to backend server. Ensure backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-6 md:p-12">
      <header className="max-w-6xl mx-auto flex justify-between items-center border-b border-slate-800 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            BrandForge AI
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Powered by IBM Granite • Automated Creative Co-Pilot
          </p>
        </div>
        <span className="bg-blue-900/50 text-blue-300 border border-blue-700/50 text-xs px-3 py-1 rounded-full font-mono">
          IBM AI Builders Challenge
        </span>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <section className="lg:col-span-5 bg-slate-800/80 border border-slate-700 p-6 rounded-xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4 text-blue-300">Brand Brief</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Business Name</label>
              <input
                type="text"
                required
                placeholder="e.g. EcoPulse"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
                value={formData.businessName}
                onChange={(e) => setFormData({...formData, businessName: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Industry</label>
              <input
                type="text"
                required
                placeholder="e.g. Sustainable Apparel"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
                value={formData.industry}
                onChange={(e) => setFormData({...formData, industry: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Target Audience</label>
              <input
                type="text"
                required
                placeholder="e.g. Eco-conscious youth"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
                value={formData.targetAudience}
                onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Brand Tone</label>
              <select
                className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
                value={formData.tone}
                onChange={(e) => setFormData({...formData, tone: e.target.value})}
              >
                <option value="Professional">Professional & Trustworthy</option>
                <option value="Bold">Bold & Energetic</option>
                <option value="Casual">Casual & Friendly</option>
                <option value="Luxury">Luxury & Premium</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Business Concept</label>
              <textarea
                rows="3"
                required
                placeholder="Describe your offer..."
                className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
            >
              {loading ? <span>Forging Brand Kit...</span> : <span> Generate Brand Kit</span>}
            </button>
          </form>
        </section>

        {/* Output Area */}
        <section className="lg:col-span-7 space-y-6">
          {!results && !loading && (
            <div className="h-full bg-slate-800/40 border border-dashed border-slate-700 rounded-xl p-12 flex flex-col items-center justify-center text-center">
              <div className="text-4xl mb-3"></div>
              <h3 className="text-lg font-medium text-slate-300">No Brand Kit Generated Yet</h3>
              <p className="text-slate-500 text-sm max-w-sm mt-1">
                Fill in the brief on the left to generate marketing assets with IBM Granite.
              </p>
            </div>
          )}

          {loading && (
            <div className="h-full bg-slate-800/40 border border-slate-700 rounded-xl p-12 flex flex-col items-center justify-center text-center">
              <div className="animate-spin text-4xl mb-3"></div>
              <h3 className="text-lg font-medium text-blue-300">IBM Granite is crafting your brand...</h3>
            </div>
          )}

          {results && !loading && (
            <div className="space-y-6">
              <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Slogans</h3>
                <div className="space-y-2">
                  {results.slogans.map((slogan, idx) => (
                    <div key={idx} className="bg-slate-900/60 p-3 rounded border border-slate-800 text-slate-200 text-sm font-medium">
                      "{slogan}"
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Color Palette</h3>
                <div className="grid grid-cols-5 gap-2">
                  {results.colorPalette.map((color, idx) => (
                    <div key={idx} className="text-center">
                      <div className="h-12 rounded mb-1 border border-slate-700" style={{ backgroundColor: color.hex }}></div>
                      <span className="block text-[10px] text-slate-400 font-mono">{color.hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Social Media Captions</h3>
                <div className="space-y-3">
                  {results.socialPosts.map((post, idx) => (
                    <div key={idx} className="bg-slate-900/60 p-3 rounded border border-slate-800">
                      <span className="text-xs font-bold text-indigo-400 block mb-1">{post.platform}</span>
                      <p className="text-xs text-slate-300 whitespace-pre-line">{post.caption}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}