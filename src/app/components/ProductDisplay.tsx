import { Clock, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import xrayImage1 from '../../imports/Screenshot_2026-06-08_at_1.53.19_PM.png';
import xrayImage2 from '../../imports/Screenshot_2026-06-08_at_1.53.25_PM.png';

export default function ProductDisplay() {
  const container = useScrollAnimation();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={container.elementRef}
          className={`bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-200 transition-all duration-700 ${
            container.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="bg-gray-100 px-6 py-3 flex items-center gap-2 border-b border-gray-200">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="flex-1 text-center text-sm text-gray-500">
                probea.in
              </div>
            </div>

            <div className="grid lg:grid-cols-3 min-h-[500px]">
              <div className="lg:col-span-2 bg-[var(--navy)] p-6">
                <div className="grid grid-cols-2 gap-6 h-full">
                  <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Chest X-ray (PA View)</h3>
                    <div className="bg-black rounded-lg h-80 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={xrayImage1}
                        alt="Chest X-ray"
                        className="w-full h-full object-contain opacity-90"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Knee X-ray (AP View)</h3>
                    <div className="bg-black rounded-lg h-80 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={xrayImage2}
                        alt="Knee X-ray"
                        className="w-full h-full object-contain opacity-90"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-4 text-[var(--cyan)] text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>ANALYSIS COMPLETE • 3.2s</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 border-l border-gray-200 overflow-y-auto">
                <div className="mb-5">
                  <div className="text-xs text-gray-500 mb-1">PATIENT • XR-2026-05217</div>
                  <h2 className="text-xl font-bold text-gray-900">AI Analysis Report</h2>
                </div>

                {/* Chest X-ray findings */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--cyan)]"></div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Chest X-ray (PA View)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-gray-900">Cardiac Silhouette</span>
                      </div>
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Normal</span>
                      <p className="text-xs text-gray-500 mt-1">Cardiothoracic ratio within limits</p>
                    </div>
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-gray-900">Hilar Prominence</span>
                      </div>
                      <span className="text-xs font-bold text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded-full">Monitor</span>
                      <p className="text-xs text-gray-500 mt-1">Mild bilateral hilar fullness</p>
                    </div>
                  </div>
                </div>

                {/* Knee X-ray findings */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--cyan)]"></div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Knee X-ray (AP View)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-gray-900">Joint Space</span>
                      </div>
                      <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">Reduced</span>
                      <p className="text-xs text-gray-500 mt-1">Medial narrowing — Grade II</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-gray-900">Subchondral</span>
                      </div>
                      <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">Mild</span>
                      <p className="text-xs text-gray-500 mt-1">Increased medial tibial density</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
