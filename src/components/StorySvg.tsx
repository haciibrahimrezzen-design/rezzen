import type { GraphicId } from '../data/questions';

export function PawSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="18" cy="24" rx="6.5" ry="8" transform="rotate(-18 18 24)" />
      <ellipse cx="32" cy="17" rx="6.2" ry="8.2" />
      <ellipse cx="46" cy="24" rx="6.5" ry="8" transform="rotate(18 46 24)" />
      <path d="M16 43c0-8.5 7.2-14.5 16-14.5s16 6 16 14.5c0 6.5-5.2 10.5-10.5 10.5-2.6 0-4.1-1-5.5-1s-2.9 1-5.5 1C21.2 53.5 16 49.5 16 43z" />
    </svg>
  );
}

export function BackpackSvg({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M30 22c0-7 20-7 20 0" stroke="#095C4B" strokeWidth="5" strokeLinecap="round" />
      <rect x="16" y="22" width="48" height="48" rx="16" fill="#0D7C66" />
      <rect x="22" y="42" width="36" height="22" rx="9" fill="#E3F3EE" />
      <rect x="16" y="22" width="48" height="20" rx="10" fill="#139A7E" />
      <circle cx="40" cy="48" r="5" fill="#D9820B" />
      <path d="M34 56h12" stroke="#095C4B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function SecretChestSvg({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M14 38c0-11 9-18 26-18s26 7 26 18H14z" fill="#C84B31" />
      <rect x="14" y="36" width="52" height="32" rx="8" fill="#A93C25" />
      <rect x="14" y="35" width="52" height="7" fill="#D9820B" />
      <rect x="31" y="33" width="18" height="22" rx="6" fill="#FDF3DF" stroke="#B06706" strokeWidth="3" />
      <circle cx="40" cy="42" r="3.2" fill="#1B3229" />
      <path d="M40 44.5v5" stroke="#1B3229" strokeWidth="3" strokeLinecap="round" />
      <rect x="20" y="21" width="6" height="14" rx="3" fill="#D9820B" />
      <rect x="54" y="21" width="6" height="14" rx="3" fill="#D9820B" />
    </svg>
  );
}

export function StoryGraphic({ id, className = 'w-20 h-20' }: { id: GraphicId; className?: string }) {
  switch (id) {
    case 'askParent':
    case 'tellParent':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E3F3EE" />
          {/* Adult warm figure */}
          <circle cx="33" cy="33" r="10" fill="#D9820B" />
          <path d="M17 65c0-11 7-19 16-19s16 8 16 19" fill="#0D7C66" />
          {/* Little child figure */}
          <circle cx="56" cy="43" r="8" fill="#F0A53A" />
          <path d="M44 65c0-8 5.5-14 12-14s12 6 12 14" fill="#139A7E" />
          {/* Protective check heart badge */}
          <circle cx="62" cy="24" r="11" fill="#FFFFFF" stroke="#0D7C66" strokeWidth="3" />
          <path d="M57 24.5l3.5 3.5 6.5-7" stroke="#0D7C66" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'sendAll':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FCEBE7" />
          <path d="M22 45L65 24L53 64L42 49L22 45Z" fill="#C84B31" stroke="#8C2F1C" strokeWidth="3" strokeLinejoin="round" />
          <path d="M65 24L42 49" stroke="#FCEBE7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="26" r="5" fill="#D9820B" opacity="0.7" />
          <circle cx="70" cy="56" r="4" fill="#D9820B" opacity="0.7" />
          <circle cx="31" cy="66" r="4.5" fill="#C84B31" opacity="0.45" />
        </svg>
      );

    case 'staysForever':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E3F3EE" />
          <rect x="24" y="18" width="40" height="52" rx="8" fill="#1B3229" />
          <rect x="29" y="24" width="30" height="36" rx="4" fill="#FDF3DF" />
          <g fill="#D9820B">
            <ellipse cx="38" cy="39" rx="2.6" ry="3.4" />
            <ellipse cx="44" cy="35.5" rx="2.4" ry="3.4" />
            <ellipse cx="50" cy="39" rx="2.6" ry="3.4" />
            <path d="M36 47c0-3.5 3.6-6 8-6s8 2.5 8 6c0 2.6-2 4.3-4.5 4.3-1.4 0-2.3-.5-3.5-.5s-2.1.5-3.5.5C38 51.3 36 49.6 36 47z" />
          </g>
          <circle cx="44" cy="65" r="2.5" fill="#E3F3EE" />
        </svg>
      );

    case 'waveErase':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E7F3FA" />
          <path d="M16 50c7-10 15-10 22 0s15 10 22 0 9-8 12-5v19H16V50z" fill="#2573A8" />
          <path d="M16 40c8-8 16-8 24 0s16 8 24 0" stroke="#7CC0EA" strokeWidth="5" strokeLinecap="round" />
          <circle cx="28" cy="28" r="5" fill="#D9820B" opacity="0.65" />
          <path d="M52 24l12 12M64 24L52 36" stroke="#C84B31" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'homeAddress':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FCEBE7" />
          <path d="M18 44L44 21L70 44" stroke="#A93C25" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="26" y="42" width="36" height="28" rx="4" fill="#FFFFFF" stroke="#C84B31" strokeWidth="3.5" />
          <rect x="38" y="51" width="12" height="19" rx="2" fill="#D9820B" />
          <rect x="30" y="47" width="5" height="6" rx="1" fill="#2573A8" />
          <rect x="53" y="47" width="5" height="6" rx="1" fill="#2573A8" />
        </svg>
      );

    case 'favColor':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E3F3EE" />
          <path d="M44 20c-14 0-25 10-25 23 0 11 8 21 19 21 5 0 7-4 6-7-.8-2.5 1-5 4-5h4c9 0 17-6 17-14 0-11-11-18-25-18z" fill="#FDF3DF" stroke="#B06706" strokeWidth="3" />
          <circle cx="32" cy="36" r="5" fill="#C84B31" />
          <circle cx="44" cy="30" r="5" fill="#D9820B" />
          <circle cx="56" cy="36" r="5" fill="#0D7C66" />
          <circle cx="31" cy="50" r="5" fill="#2573A8" />
        </svg>
      );

    case 'phoneNumber':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FCEBE7" />
          <rect x="28" y="17" width="32" height="54" rx="8" fill="#1B3229" />
          <rect x="32" y="23" width="24" height="36" rx="3" fill="#FFFFFF" />
          <g fill="#C84B31">
            <circle cx="38" cy="31" r="2.8" />
            <circle cx="44" cy="31" r="2.8" />
            <circle cx="50" cy="31" r="2.8" />
            <circle cx="38" cy="40" r="2.8" />
            <circle cx="44" cy="40" r="2.8" />
            <circle cx="50" cy="40" r="2.8" />
            <circle cx="38" cy="49" r="2.8" />
            <circle cx="44" cy="49" r="2.8" />
            <circle cx="50" cy="49" r="2.8" />
          </g>
          <circle cx="44" cy="65" r="2.8" fill="#FDF3DF" />
        </svg>
      );

    case 'sunDrawing':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FDF3DF" />
          <rect x="22" y="20" width="44" height="48" rx="6" fill="#FFFFFF" stroke="#D8E0DA" strokeWidth="3" />
          <circle cx="44" cy="41" r="11" fill="#F2B134" />
          <path d="M44 24v4M44 54v4M27 41h4M57 41h4M32 29l3 3M53 50l3 3M56 29l-3 3M35 50l-3 3" stroke="#D9820B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M39 40a1.5 1.5 0 100 3M49 40a1.5 1.5 0 100 3" stroke="#1B3229" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 45c2 2.5 6 2.5 8 0" stroke="#1B3229" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M27 60c5-4 12-4 17 0s12 4 17 0" stroke="#0D7C66" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'tellName':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FCEBE7" />
          <rect x="18" y="24" width="52" height="36" rx="12" fill="#FFFFFF" stroke="#C84B31" strokeWidth="4" />
          <path d="M32 60l-6 11 16-11" fill="#FFFFFF" stroke="#C84B31" strokeWidth="4" strokeLinejoin="round" />
          <path d="M30 37h28M30 47h18" stroke="#C84B31" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="58" cy="47" r="4.5" fill="#D9820B" />
        </svg>
      );

    case 'noPermission':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E3F3EE" />
          <path d="M44 21l22 9v15c0 14-9.5 23-22 27-12.5-4-22-13-22-27V30l22-9z" fill="#0D7C66" />
          <path d="M44 28l15 6v10c0 10-6.5 16.5-15 19.5-8.5-3-15-9.5-15-19.5V34l15-6z" fill="#139A7E" />
          <path d="M35 44l6 6 12-13" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'shareEmbarrassing':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FCEBE7" />
          <rect x="20" y="28" width="48" height="34" rx="8" fill="#C84B31" />
          <rect x="33" y="22" width="22" height="9" rx="3" fill="#A93C25" />
          <circle cx="44" cy="45" r="11" fill="#FFFFFF" />
          <circle cx="44" cy="45" r="6" fill="#1B3229" />
          <path d="M22 24l44 40" stroke="#FDF3DF" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'kindStar':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FDF3DF" />
          <path
            d="M44 19l7.2 14.6L67 36l-11.5 11.2 2.7 15.8L44 55.6 29.8 63l2.7-15.8L21 36l15.8-2.4L44 19z"
            fill="#F2B134"
            stroke="#B06706"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="39" cy="42" r="2.2" fill="#1B3229" />
          <circle cx="49" cy="42" r="2.2" fill="#1B3229" />
          <path d="M39 48c3 3 7 3 10 0" stroke="#1B3229" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'meanCloud':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#ECEAE5" />
          <path
            d="M27 56h35c6.5 0 11.5-5 11.5-11s-5-10.5-11-11c-2-9-10-15-19.5-15-10.5 0-19 8-19.5 18-5.5 1-9.5 5.5-9.5 11 0 4.5 5.5 8 13 8z"
            fill="#8E9B95"
            stroke="#5D6B65"
            strokeWidth="3"
          />
          <path d="M36 41l4 3M52 41l-4 3" stroke="#1B3229" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 50c3.5-3 8.5-3 12 0" stroke="#1B3229" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'weakPin':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FCEBE7" />
          <rect x="16" y="30" width="56" height="28" rx="10" fill="#FFFFFF" stroke="#C84B31" strokeWidth="3.5" />
          <text x="44" y="50" textAnchor="middle" fill="#A93C25" fontSize="20" fontWeight="800" fontFamily="Fredoka, sans-serif">
            1234
          </text>
        </svg>
      );

    case 'namePin':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FDF3DF" />
          <rect x="16" y="30" width="56" height="28" rx="10" fill="#FFFFFF" stroke="#D9820B" strokeWidth="3.5" />
          <text x="44" y="50" textAnchor="middle" fill="#9D5A05" fontSize="19" fontWeight="800" fontFamily="Fredoka, sans-serif">
            PATİ
          </text>
        </svg>
      );

    case 'secretPin':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E3F3EE" />
          <rect x="26" y="40" width="36" height="28" rx="8" fill="#0D7C66" />
          <path d="M33 40V30c0-6 5-11 11-11s11 5 11 11v10" stroke="#095C4B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="44" cy="52" r="4.5" fill="#FDF3DF" />
          <path d="M44 55v6" stroke="#FDF3DF" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 24l3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L53 31l6-1 3-6z" fill="#F2B134" />
        </svg>
      );

    case 'photoClue':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#FDF3DF" />
          <rect x="20" y="29" width="48" height="34" rx="9" fill="#0D7C66" />
          <rect x="33" y="22" width="22" height="9" rx="4" fill="#095C4B" />
          <circle cx="44" cy="46" r="11" fill="#FDF3DF" />
          <circle cx="44" cy="46" r="6" fill="#2573A8" />
          <circle cx="59" cy="36" r="3" fill="#F2B134" />
        </svg>
      );

    case 'videoClue':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E7F3FA" />
          <rect x="18" y="26" width="52" height="36" rx="10" fill="#2573A8" />
          <path d="M39 35l16 9-16 9V35z" fill="#FFFFFF" />
        </svg>
      );

    case 'commentClue':
      return (
        <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#E3F3EE" />
          <path d="M19 30c0-6 5-10 11-10h28c6 0 11 4 11 10v20c0 6-5 10-11 10H38l-12 10V60h-1c-4 0-6-4-6-10V30z" fill="#D9820B" />
          <path d="M44 48s-9-5.5-9-11.5c0-3 2.5-5.5 5.5-5.5 1.8 0 3 1 3.5 2 .5-1 1.7-2 3.5-2 3 0 5.5 2.5 5.5 5.5 0 6-9 11.5-9 11.5z" fill="#FFFFFF" />
        </svg>
      );
  }
}

export function VoiceBars({ active }: { active: boolean }) {
  return (
    <span className="inline-flex items-end gap-1 h-5 w-5" aria-hidden="true">
      <span
        className={`w-1 rounded-full bg-current transition-all ${active ? 'h-4 animate-wave-bar' : 'h-2'}`}
        style={{ animationDelay: '0ms' }}
      />
      <span
        className={`w-1 rounded-full bg-current transition-all ${active ? 'h-5 animate-wave-bar' : 'h-3.5'}`}
        style={{ animationDelay: '160ms' }}
      />
      <span
        className={`w-1 rounded-full bg-current transition-all ${active ? 'h-3.5 animate-wave-bar' : 'h-2.5'}`}
        style={{ animationDelay: '320ms' }}
      />
    </span>
  );
}
