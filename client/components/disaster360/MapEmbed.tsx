import { useMemo } from "react";
import { INDIA_STATES, StateInfo } from "@/data/india-states";
import { useElementSize } from "@/hooks/use-size";

type MapEmbedProps = {
  lat?: number;
  lon?: number;
  zoom?: number;
  height?: number;
  onStateClick?: (state: StateInfo) => void;
  filterStateCode?: string | null;
};

export default function MapEmbed({ lat = 21.7679, lon = 78.8718, zoom = 4, height = 380, onStateClick, filterStateCode = null }: MapEmbedProps) {
  // Fixed bbox to keep overlay aligned
  const bbox = useMemo(() => ({
    minLon: lon - 30,
    maxLon: lon + 30,
    minLat: lat - 15,
    maxLat: lat + 15,
  }), [lat, lon]);

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.minLon}%2C${bbox.minLat}%2C${bbox.maxLon}%2C${bbox.maxLat}&layer=mapnik&marker=${lat}%2C${lon}`;

  const { ref, width } = useElementSize<HTMLDivElement>();
  const h = height;

  const points = useMemo(() => {
    const list = INDIA_STATES.filter((s) => !filterStateCode || s.code === filterStateCode);
    return list.map((s) => {
      const x = ((s.lon - bbox.minLon) / (bbox.maxLon - bbox.minLon)) * Math.max(width, 1);
      const y = (1 - (s.lat - bbox.minLat) / (bbox.maxLat - bbox.minLat)) * h;
      return { s, x, y };
    });
  }, [bbox.maxLat, bbox.maxLon, bbox.minLat, bbox.minLon, filterStateCode, h, width]);

  return (
    <div ref={ref as any} className="relative w-full overflow-hidden rounded-xl border shadow-sm" style={{ height: h }}>
      <iframe
        title="Training Locations Map"
        src={src}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {/* Pins overlay */}
      {points.map(({ s, x, y }) => (
        <button
          key={s.code}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-saffron text-white shadow hover:brightness-110"
          style={{ left: `${x}px`, top: `${y}px`, width: 14, height: 14 }}
          title={`${s.name} (${s.capital})`}
          onClick={() => onStateClick?.(s)}
        />
      ))}
      <a
        className="absolute bottom-3 left-3 rounded bg-card/80 px-3 py-1 text-xs text-muted-foreground hover:underline"
        href={`https://www.openstreetmap.org/#map=${zoom}/${lat}/${lon}`}
        target="_blank"
        rel="noreferrer"
      >
        View interactive map
      </a>
    </div>
  );
}
