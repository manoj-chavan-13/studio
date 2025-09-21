"use client";

import Image from 'next/image';
import { sponsors } from '@/lib/mock-data';

export default function SponsorsMarquee() {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="flex animate-scroll">
        {[...sponsors, ...sponsors].map((sponsor, index) => (
          <div
            key={index}
            className="mx-8 flex-shrink-0"
            style={{ width: '160px' }}
          >
            <Image
              src={sponsor.logoUrl}
              alt={sponsor.name}
              width={160}
              height={80}
              className="object-contain"
              data-ai-hint="company logo"
            />
          </div>
        ))}
      </div>
      <style jsx global>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
