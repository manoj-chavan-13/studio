"use client";

import Image from 'next/image';
import { sponsors } from '@/lib/mock-data';

export default function SponsorsMarquee() {
  const allSponsors = [...sponsors, ...sponsors];

  return (
    <div
      className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]">
      <ul
        className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
        {allSponsors.map((sponsor, index) => (
          <li key={index}>
            <Image
              src={sponsor.logoUrl}
              alt={sponsor.name}
              width={160}
              height={80}
              className="object-contain"
              data-ai-hint="company logo"
            />
          </li>
        ))}
      </ul>
      <style jsx global>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0) }
          to { transform: translateX(-50%) }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
