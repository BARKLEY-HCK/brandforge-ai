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
  const [copiedKey, setCopiedKey] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Dynamic API URL for Vercel deployment / local development fallback
    const API_URL = import.meta.env.VITE_API_URL || '/api/generate-brand';

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      alert("Error connecting to server. Ensure backend is running or API route is accessible.");
    } finally {
      setLoading(false);
    }
  };

  // Helper: Copy individual section text to clipboard
  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Helper: Generate dynamic badge initials with lightning icon (e.g. "Mizzo Limited" -> "⚡ ML")
  const getLogoBadge = (name) => {
    if (!name) return '⚡ ML';
    const words = name.trim().split(/\s+/);
    if (words.length >= 2) {
      return `⚡ ${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return `⚡ ${name.slice(0, 2)}`.toUpperCase();
  };

  // Helper: Download full Brand Kit as a formatted text file
  const handleDownloadBrandKit = () => {
    if (!results) return;

    const content = `==================================================
BRANDFORGE AI - BRAND IDENTITY KIT
Business Name: ${formData.businessName}
Industry: ${formData.industry}
Target Audience: ${formData.targetAudience}
Tone: ${formData.tone}
==================================================

1. BRAND SUMMARY
${results.brandSummary}

2. SLOGANS
${results.slogans.map((s, i) => `- "${s}"`).join('\n')}

3. PRODUCT DESCRIPTION
${results.productDescription}

4. COLOR PALETTE
${results.colorPalette.map(c => `- ${c.name}: ${c.hex}`).join('\n')}

5. SOCIAL MEDIA POSTS
${results.socialPosts.map(p => `[${p.platform}]\n${p.caption}\n`).join('\n')}

6. CAMPAIGN COPY
${results.campaigns.map(c => `[${c.platform}]\n${c.caption}\n`).join('\n')}

==================================================
Generated via BrandForge AI • Powered by IBM Granite
Built by Samuel Lugallah
==================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${formData.businessName.replace(/\s+/g, '_')}_BrandKit.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-6 md:p-12 flex flex-col justify-between">
      <div>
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

        <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Form */}
          <section className="lg:col-span-5 bg-slate-800/80 border border-slate-700 p-6 rounded-xl shadow-xl h-fit">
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
                  placeholder="e.g. Renewable Energy"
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
                  placeholder="e.g. Eco-conscious homeowners & businesses"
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
                  placeholder="e.g. Smart solar energy storage solutions..."
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2.5 text-white focus:outline-none focus:border-blue-500"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800/60 text-white font-medium py-3 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <span className="flex items-center space-x-2">
                    <span className="animate-spin">⚡</span>
                    <span>✨ Creating Brand Identity...</span>
                  </span>
                ) : (
                  <span>⚡ Generate Brand Kit</span>
                )}
              </button>
            </form>
          </section>

          {/* Output Area */}
          <section className="lg:col-span-7 space-y-6">
            {!results && !loading && (
              <div className="h-full bg-slate-800/40 border border-dashed border-slate-700 rounded-xl p-12 flex flex-col items-center justify-center text-center">
                <div className="text-4xl mb-3">🛠️</div>
                <h3 className="text-lg font-medium text-slate-300">No Brand Kit Generated Yet</h3>
                <p className="text-slate-500 text-sm max-w-sm mt-1">
                  Fill in the brief on the left to generate marketing assets with IBM Granite.
                </p>
              </div>
            )}

            {loading && (
              <div className="h-full bg-slate-800/40 border border-slate-700 rounded-xl p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="animate-spin text-5xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold text-blue-300">IBM Granite is forging your brand...</h3>
                <p className="text-slate-400 text-sm mt-2">Generating logos, social campaigns, ad copy, and messaging.</p>
              </div>
            )}

            {results && !loading && (
              <div className="space-y-6">
                {/* Download Header Bar */}
                <div className="flex justify-between items-center bg-slate-800/90 border border-slate-700 p-4 rounded-xl shadow-md">
                  <div>
                    <h3 className="text-sm font-bold text-white">Brand Assets Ready</h3>
                    <p className="text-xs text-slate-400">Copy individual assets or download the full brief.</p>
                  </div>
                  <button
                    onClick={handleDownloadBrandKit}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all flex items-center space-x-2 shadow"
                  >
                    <span>📥</span>
                    <span>Download Brand Kit</span>
                  </button>
                </div>

                {/* 1. Brand Summary */}
                <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl relative group">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Brand Summary</h3>
                    <button
                      onClick={() => handleCopy(results.brandSummary, 'summary')}
                      className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition"
                    >
                      {copiedKey === 'summary' ? '✅ Copied!' : '📋 Copy'}
                    </button>
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed">{results.brandSummary}</p>
                </div>

                {/* 2. Branded Logo Badge Concept */}
                <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="px-4 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-xl font-black text-white shadow-xl border border-blue-400/40 tracking-wider">
                      {getLogoBadge(formData.businessName)}
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Logo Badge Blueprint</h3>
                      <div className="text-lg font-bold text-white mt-0.5">{formData.businessName || 'Brand Identity'}</div>
                      <span className="text-xs text-slate-400">Minimalist Monogram Badge • AI Asset Placeholder</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(`Logo Badge: ${getLogoBadge(formData.businessName)} (${formData.businessName})`, 'logo')}
                    className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition"
                  >
                    {copiedKey === 'logo' ? '✅ Copied!' : '📋 Copy'}
                  </button>
                </div>

                {/* 3. Slogans */}
                <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Slogans</h3>
                    <button
                      onClick={() => handleCopy(results.slogans.join('\n'), 'slogans')}
                      className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition"
                    >
                      {copiedKey === 'slogans' ? '✅ Copied!' : '📋 Copy All'}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {results.slogans.map((slogan, idx) => (
                      <div key={idx} className="bg-slate-900/60 p-3 rounded border border-slate-800 text-slate-200 text-sm font-medium flex justify-between items-center">
                        <span>"{slogan}"</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Product Description */}
                <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Product Description</h3>
                    <button
                      onClick={() => handleCopy(results.productDescription, 'desc')}
                      className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition"
                    >
                      {copiedKey === 'desc' ? '✅ Copied!' : '📋 Copy'}
                    </button>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed bg-slate-900/60 p-3 rounded border border-slate-800">
                    {results.productDescription}
                  </p>
                </div>

                {/* 5. Color Palette */}
                <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                  <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Color Palette</h3>
                  <div className="grid grid-cols-5 gap-2">
                    {results.colorPalette.map((color, idx) => (
                      <div key={idx} className="text-center">
                        <div className="h-12 rounded mb-1 border border-slate-700 shadow-inner" style={{ backgroundColor: color.hex }}></div>
                        <span className="block text-[10px] text-slate-400 font-mono">{color.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. Social Media & Campaigns */}
                <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">
                  <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Social Media & Multi-Channel Marketing</h3>
                  <div className="space-y-3">
                    {results.socialPosts.concat(results.campaigns).map((post, idx) => (
                      <div key={idx} className="bg-slate-900/60 p-3 rounded border border-slate-800 relative group">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-indigo-400">{post.platform}</span>
                          <button
                            onClick={() => handleCopy(post.caption, `post-${idx}`)}
                            className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded transition"
                          >
                            {copiedKey === `post-${idx}` ? '✅ Copied!' : '📋 Copy'}
                          </button>
                        </div>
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

      {/* Footer */}
      <footer className="max-w-6xl mx-auto w-full border-t border-slate-800 pt-6 mt-8 text-center text-xs text-slate-500">
        <p>Powered by <span className="text-slate-400 font-medium">IBM Granite</span> • Built by <span className="text-blue-400 font-medium">Samuel Lugallah</span> for the IBM AI Builders Challenge</p>
      </footer>
    </div>
  );
}