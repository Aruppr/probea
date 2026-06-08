import { ImageWithFallback } from './figma/ImageWithFallback';
import logoNew from '../../imports/logo-new.jpg';
import miracleLogo from '../../imports/miracle_logo.png';

const logos = [
  { src: logoNew, alt: 'Hospital partner' },
  { src: miracleLogo, alt: 'Miracle hospital' },
];

export default function TrustedBy() {
  return (
    <section className="py-14 bg-gray-50 border-y border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center gap-10 sm:gap-0">
          {/* Left label */}
          <div className="sm:w-56 flex-shrink-0 text-center sm:text-left sm:border-r sm:border-gray-200 sm:pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1C2E]/40 leading-snug">
              Trusted by<br className="hidden sm:block" /> Leading Hospitals
            </p>
            <div className="mt-2 w-8 h-0.5 bg-[#4DD9D9] mx-auto sm:mx-0 rounded-full" />
          </div>

          {/* Logos */}
          <div className="flex-1 flex flex-wrap items-center justify-center sm:justify-around gap-10 sm:pl-10">
            {logos.map(({ src, alt }) => (
              <ImageWithFallback
                key={alt}
                src={src}
                alt={alt}
                className="h-10 w-auto object-contain grayscale opacity-50 hover:opacity-80 hover:grayscale-0 transition-all duration-400"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
