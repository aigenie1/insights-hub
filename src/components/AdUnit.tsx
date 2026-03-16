import { useEffect } from 'react';

interface AdUnitProps {
  slot: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  responsive?: 'true' | 'false';
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdUnit({ slot, format = 'auto', responsive = 'true', className = '' }: AdUnitProps) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error('AdSense error:', e);
    }
  }, []);

  return (
    <div className={`ad-container my-8 overflow-hidden flex justify-center items-center bg-gray-50 border border-dashed border-gray-300 rounded-lg min-h-[100px] ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-8726224655970996"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive}
      />
      {/* Placeholder text for development/preview since ads won't show on localhost/preview domains without approval */}
      <div className="absolute text-xs text-gray-400 pointer-events-none uppercase tracking-widest">
        Advertisement Placeholder (Slot: {slot})
      </div>
    </div>
  );
}
