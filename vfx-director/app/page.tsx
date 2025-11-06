'use client';

import { useState } from 'react';
import VFXBreakdown from '@/components/VFXBreakdown';

export default function Home() {
  const [sceneInput, setSceneInput] = useState('');
  const [breakdown, setBreakdown] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState<'marathi' | 'english'>('english');

  const generateBreakdown = async () => {
    if (!sceneInput.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sceneInput, language }),
      });

      const data = await response.json();
      setBreakdown(data);
    } catch (error) {
      console.error('Error generating breakdown:', error);
    } finally {
      setLoading(false);
    }
  };

  const sampleScenes = [
    {
      title: 'Epic Dragon Battle',
      description: 'A massive fire-breathing dragon soaring through stormy skies at sunset, attacking a medieval castle with knights defending. Dynamic camera tracking the dragon\'s flight path.',
      marathi: 'एपिक ड्रॅगन युद्ध',
    },
    {
      title: 'Cyberpunk Chase',
      description: 'Neon-lit Tokyo streets at night, flying cars weaving through holographic billboards, rain-soaked roads reflecting colorful lights. High-speed chase sequence with drone camera.',
      marathi: 'सायबरपंक चेस',
    },
    {
      title: 'Magic Portal',
      description: 'Ancient temple interior, mystical blue portal opening with swirling energy particles, golden hour lighting through temple windows, camera slowly pushing toward portal.',
      marathi: 'जादूचे पोर्टल',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                VFX Director AI
              </h1>
              <p className="text-gray-400 mt-1">
                {language === 'marathi' ? 'सिनेमॅटिक VFX पाइपलाइन जनरेटर' : 'Cinematic VFX Pipeline Generator'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setLanguage('english')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  language === 'english'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('marathi')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  language === 'marathi'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                }`}
              >
                मराठी
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Input Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-4">
              {language === 'marathi' ? 'तुमचे सीन वर्णन करा' : 'Describe Your Scene'}
            </h2>
            <textarea
              value={sceneInput}
              onChange={(e) => setSceneInput(e.target.value)}
              placeholder={
                language === 'marathi'
                  ? 'स्थान, मूड, पात्रे, प्रभाव, दिवसाचा वेळ, कॅमेरा स्टाइल यासह तपशीलवार सीन वर्णन प्रविष्ट करा...'
                  : 'Enter detailed scene description including location, mood, characters, effects, time of day, camera style...'
              }
              className="w-full h-48 bg-slate-900/50 border border-purple-500/30 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
            />

            <div className="mt-6 flex gap-4">
              <button
                onClick={generateBreakdown}
                disabled={loading || !sceneInput.trim()}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                {loading
                  ? language === 'marathi'
                    ? '⚡ तयार करत आहे...'
                    : '⚡ Generating...'
                  : language === 'marathi'
                  ? '🎬 VFX ब्रेकडाउन तयार करा'
                  : '🎬 Generate VFX Breakdown'}
              </button>
            </div>
          </div>

          {/* Sample Scenes */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-300 mb-4">
              {language === 'marathi' ? '📽️ सॅम्पल सीन्स' : '📽️ Sample Scenes'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sampleScenes.map((scene, idx) => (
                <button
                  key={idx}
                  onClick={() => setSceneInput(scene.description)}
                  className="bg-slate-800/30 border border-purple-500/20 hover:border-purple-500/50 rounded-lg p-4 text-left transition-all hover:bg-slate-800/50"
                >
                  <h4 className="text-purple-400 font-semibold mb-1">
                    {language === 'marathi' ? scene.marathi : scene.title}
                  </h4>
                  <p className="text-gray-400 text-sm line-clamp-3">{scene.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Breakdown Display */}
        {breakdown && <VFXBreakdown breakdown={breakdown} language={language} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 bg-black/30 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-6 text-center text-gray-400">
          <p>
            {language === 'marathi'
              ? 'VFX कलाकार आणि AI निर्मात्यांसाठी व्यावसायिक सिनेमॅटिक पाइपलाइन'
              : 'Professional Cinematic Pipeline for VFX Artists & AI Creators'}
          </p>
        </div>
      </footer>
    </div>
  );
}
