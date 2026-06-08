import { ArrowRight, ChevronDown } from 'lucide-react';
import cxrImage from '../../imports/CXR_abnormality.png';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-[var(--cyan)]/5 to-white min-h-screen flex items-center py-12 lg:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[var(--cyan)]/10 border border-[var(--cyan)]/20 px-4 py-2 rounded-full mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse"></div>
              <span className="text-sm font-medium text-[var(--navy)]">AI-Powered Clinical Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Healthcare Intelligence <br />
              <span className="text-[var(--cyan)]">for the Future of</span> <br />
              Clinical Care
            </h1>

            <p className="text-base lg:text-lg text-gray-600 mb-8 max-w-xl">
              Probea AI builds intelligent solutions that help healthcare teams interpret data, act faster, and deliver better outcomes across radiology, critical care and clinical workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#request-demo" className="bg-[var(--navy)] text-white px-5 py-2.5 lg:px-6 lg:py-3 rounded-lg hover:bg-[var(--navy-dark)] transition-all duration-200 flex items-center justify-center gap-2 text-sm lg:text-base cursor-pointer">
                Request Demo
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919582220608" target="_blank" rel="noopener noreferrer" className="border-2 border-green-500 text-green-700 px-5 py-2.5 lg:px-6 lg:py-3 rounded-lg hover:bg-green-50 transition-all duration-200 flex items-center justify-center gap-2 text-sm lg:text-base cursor-pointer">
                Chat On WhatsApp
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={cxrImage}
              alt="AI-powered Chest X-ray Analysis"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-sm text-gray-500">Scroll Down</span>
        <ChevronDown className="w-6 h-6 text-[var(--cyan)]" />
      </div>
    </section>
  );
}
