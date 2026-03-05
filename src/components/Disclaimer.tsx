import { DISCLAIMER } from '../lib/phaseLanguage';

export default function Disclaimer({ className = '' }: { className?: string }) {
  return (
    <p className={`text-muted text-[10px] leading-relaxed ${className}`}>
      {DISCLAIMER}
    </p>
  );
}
