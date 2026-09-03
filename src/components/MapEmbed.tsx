interface MapEmbedProps {
  height?: number;
  title?: string;
  className?: string;
}

/**
 * Google Maps embed of the real business location (Onnelantie 1, 87100 Kajaani),
 * presented with the template's radius/shadow/grayscale treatment.
 */
export function MapEmbed({ height = 320, title = 'Hieronta ja Kehonhuolto Andino sijainti', className = '' }: MapEmbedProps) {
  return (
    <div
      className={`rounded-xl overflow-hidden border border-charcoal/[0.08] shadow-[0_20px_60px_rgba(26,26,26,0.10)] ${className}`}
    >
      <iframe
        src="https://www.google.com/maps?q=Onnelantie+1,+87100+Kajaani,+Finland&output=embed&hl=fi"
        width="100%"
        height={height}
        style={{ border: 0, filter: 'grayscale(30%) contrast(1.05)', display: 'block' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      />
    </div>
  );
}
