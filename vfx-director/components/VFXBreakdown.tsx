interface VFXBreakdownProps {
  breakdown: any;
  language: 'marathi' | 'english';
}

export default function VFXBreakdown({ breakdown, language }: VFXBreakdownProps) {
  const sections = [
    {
      id: 'sceneLayout',
      titleEn: '🎬 Scene Layout & Environment',
      titleMr: '🎬 सीन लेआउट आणि वातावरण',
      icon: '🏞️',
    },
    {
      id: 'particleSimulation',
      titleEn: '✨ Particle Simulation',
      titleMr: '✨ पार्टिकल सिम्युलेशन',
      icon: '💫',
    },
    {
      id: 'lighting',
      titleEn: '💡 Lighting & Shadows',
      titleMr: '💡 लाइटिंग आणि सावल्या',
      icon: '🔆',
    },
    {
      id: 'camera',
      titleEn: '🎥 Camera Setup',
      titleMr: '🎥 कॅमेरा सेटअप',
      icon: '📹',
    },
    {
      id: 'animation',
      titleEn: '🎭 Character Animation & Rigging',
      titleMr: '🎭 कॅरेक्टर अॅनिमेशन आणि रिगिंग',
      icon: '🦴',
    },
    {
      id: 'compositing',
      titleEn: '🎨 Compositing & Color Grading',
      titleMr: '🎨 कंपोझिटिंग आणि कलर ग्रेडिंग',
      icon: '🖼️',
    },
    {
      id: 'rendering',
      titleEn: '⚡ Rendering & Export',
      titleMr: '⚡ रेंडरिंग आणि एक्सपोर्ट',
      icon: '🎞️',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Scene Overview */}
      <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-4">
          {language === 'marathi' ? '📋 VFX पाइपलाइन ब्रेकडाउन' : '📋 VFX Pipeline Breakdown'}
        </h2>
        <p className="text-gray-300 text-lg">
          {breakdown.overview ||
            (language === 'marathi'
              ? 'तुमच्या सीनसाठी व्यापक VFX पाइपलाइन विश्लेषण'
              : 'Comprehensive VFX pipeline analysis for your scene')}
        </p>
      </div>

      {/* Pipeline Sections */}
      {sections.map((section) => {
        const data = breakdown[section.id];
        if (!data) return null;

        return (
          <div
            key={section.id}
            className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden shadow-xl hover:border-purple-500/40 transition-all"
          >
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-6 border-b border-purple-500/20">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">{section.icon}</span>
                {language === 'marathi' ? section.titleMr : section.titleEn}
              </h3>
            </div>

            <div className="p-6 space-y-4">
              {/* Description */}
              {data.description && (
                <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/10">
                  <p className="text-gray-300 leading-relaxed">{data.description}</p>
                </div>
              )}

              {/* Technical Parameters */}
              {data.parameters && Object.keys(data.parameters).length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-3">
                    {language === 'marathi' ? '⚙️ तांत्रिक पॅरामीटर्स' : '⚙️ Technical Parameters'}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(data.parameters).map(([key, value]: [string, any]) => (
                      <div
                        key={key}
                        className="bg-slate-900/50 rounded-lg p-3 border border-purple-500/10"
                      >
                        <div className="text-sm text-gray-400 mb-1">{key}</div>
                        <div className="text-white font-mono text-sm">{String(value)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Software & Tools */}
              {data.software && data.software.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-3">
                    {language === 'marathi' ? '🛠️ सॉफ्टवेअर आणि टूल्स' : '🛠️ Software & Tools'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {data.software.map((tool: string, idx: number) => (
                      <span
                        key={idx}
                        className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full text-sm border border-purple-500/30"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Steps */}
              {data.steps && data.steps.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-3">
                    {language === 'marathi' ? '📝 कार्यप्रवाह पायऱ्या' : '📝 Workflow Steps'}
                  </h4>
                  <div className="space-y-2">
                    {data.steps.map((step: string, idx: number) => (
                      <div
                        key={idx}
                        className="bg-slate-900/50 rounded-lg p-3 border border-purple-500/10 flex items-start gap-3"
                      >
                        <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-gray-300">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tips */}
              {data.tips && data.tips.length > 0 && (
                <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-lg p-4 border border-yellow-500/20">
                  <h4 className="text-lg font-semibold text-yellow-400 mb-2 flex items-center gap-2">
                    💡 {language === 'marathi' ? 'प्रो टिप्स' : 'Pro Tips'}
                  </h4>
                  <ul className="space-y-1">
                    {data.tips.map((tip: string, idx: number) => (
                      <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                        <span className="text-yellow-400">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Export Button */}
      <div className="flex gap-4 justify-center pt-8">
        <button
          onClick={() => {
            const dataStr = JSON.stringify(breakdown, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'vfx-breakdown.json';
            link.click();
          }}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 px-8 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
        >
          {language === 'marathi' ? '💾 JSON म्हणून डाउनलोड करा' : '💾 Download as JSON'}
        </button>
        <button
          onClick={() => window.print()}
          className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-3 px-8 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
        >
          {language === 'marathi' ? '🖨️ प्रिंट करा' : '🖨️ Print Breakdown'}
        </button>
      </div>
    </div>
  );
}
