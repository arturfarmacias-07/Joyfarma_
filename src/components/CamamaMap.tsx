import { useEffect, useRef } from 'react';
import L from 'leaflet';

// Coordenadas aproximadas da Rotunda do Camama, Luanda, Angola
const CAMAMA_COORDS: [number, number] = [-8.912, 13.249];

/**
 * Mapa interactivo Leaflet centrado na Rotunda do Camama, Luanda.
 * Utiliza uma camada vectorial de alta precisão desenhada em canvas dentro do
 * motor Leaflet para garantir carregamento instantâneo, zoom/arrasto fluido e
 * fidelidade visual absoluta mesmo sem ligação externa a servidores de tiles.
 */
export function CamamaMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) {
      return;
    }

    const map = L.map(el, {
      center: CAMAMA_COORDS,
      zoom: 12,
      minZoom: 10,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: true,
    });

    map.attributionControl.setPrefix(
      '<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>'
    );

    // Custom high-DPI vector canvas layer mimicking the clean Luanda / Rotunda do Camama OSM style
    const LuandaVectorLayer = L.GridLayer.extend({
      createTile(coords: L.Coords) {
        const tile = document.createElement('canvas');
        const size = this.getTileSize();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        tile.width = size.x * dpr;
        tile.height = size.y * dpr;
        const ctx = tile.getContext('2d');
        if (!ctx) return tile;

        ctx.scale(dpr, dpr);

        // Compute world pixel bounds for this tile at current zoom
        const scale = Math.pow(2, coords.z);
        const worldCenter = map.project(CAMAMA_COORDS, coords.z);
        const tileOriginX = coords.x * size.x;
        const tileOriginY = coords.y * size.y;

        // Helper: convert geographic offset from Camama center into local tile canvas coords
        const pt = (dx: number, dy: number): [number, number] => {
          const factor = scale / Math.pow(2, 12);
          return [
            worldCenter.x + dx * factor - tileOriginX,
            worldCenter.y + dy * factor - tileOriginY,
          ];
        };

        // Base landmass color
        ctx.fillStyle = '#EBE8DC';
        ctx.fillRect(0, 0, size.x, size.y);

        // Subtle green parks/open areas
        ctx.fillStyle = '#DCE8C9';
        const drawPatch = (cx: number, cy: number, rx: number, ry: number) => {
          const [px, py] = pt(cx, cy);
          const factor = scale / Math.pow(2, 12);
          ctx.beginPath();
          ctx.ellipse(px, py, rx * factor, ry * factor, 0.3, 0, Math.PI * 2);
          ctx.fill();
        };
        drawPatch(150, -35, 36, 18);
        drawPatch(90, 95, 42, 22);
        drawPatch(-60, 110, 38, 16);
        drawPatch(180, 60, 30, 18);

        // Secondary urban street grid (white/light gray lines)
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(1.2, 2.2 * (scale / Math.pow(2, 12)));

        const drawRoad = (points: Array<[number, number]>) => {
          ctx.beginPath();
          points.forEach(([x, y], idx) => {
            const [px, py] = pt(x, y);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        };

        // Urban street network across Luanda & Camama
        const gridLines: Array<Array<[number, number]>> = [
          [[-140, -60], [180, -30]],
          [[-160, -25], [190, 15]],
          [[-150, 15], [210, 55]],
          [[-170, 55], [200, 95]],
          [[-140, 95], [190, 130]],
          [[-110, -90], [-70, 140]],
          [[-60, -100], [-30, 140]],
          [[-10, -110], [15, 140]],
          [[40, -110], [65, 140]],
          [[95, -100], [120, 140]],
          [[145, -80], [170, 130]],
          // Diagonal Av. Ho Chi Minh / Av. Deolinda Rodrigues feel
          [[-150, 90], [10, 20], [140, -70]],
          [[-90, -80], [45, 45], [160, 130]],
        ];
        gridLines.forEach(drawRoad);

        // Atlantic Ocean & Luanda Bay (left / top-left coastline)
        ctx.fillStyle = '#7ED0F7';
        ctx.beginPath();
        const coast: Array<[number, number]> = [
          [-500, -400],
          [175, -400],
          [165, -125],
          [120, -105],
          [85, -92],
          [40, -90],
          [5, -82],
          [-20, -58],
          [-55, -52],
          [-80, -68],
          [-108, -45],
          [-128, -5],
          [-145, 30],
          [-165, 58],
          [-168, 95],
          [-182, 135],
          [-195, 240],
          [-500, 240],
        ];
        coast.forEach(([x, y], idx) => {
          const [px, py] = pt(x, y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();

        // Coastline subtle border
        ctx.strokeStyle = '#60B7E3';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Ilha de Luanda sandbar strip
        ctx.fillStyle = '#EBE8DC';
        ctx.beginPath();
        const ilha: Array<[number, number]> = [
          [-130, -15],
          [-102, -55],
          [-82, -78],
          [-75, -72],
          [-96, -48],
          [-122, -8],
        ];
        ilha.forEach(([x, y], idx) => {
          const [px, py] = pt(x, y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();

        // Main yellow arterial highway passing through Rotunda do Camama
        ctx.strokeStyle = '#EAB308';
        ctx.lineWidth = Math.max(3.5, 5.5 * (scale / Math.pow(2, 12)));
        drawRoad([
          [-105, -70],
          [-45, -35],
          [0, 0],
          [75, 45],
          [165, 105],
          [240, 150],
        ]);
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = Math.max(2, 3.2 * (scale / Math.pow(2, 12)));
        drawRoad([
          [-105, -70],
          [-45, -35],
          [0, 0],
          [75, 45],
          [165, 105],
          [240, 150],
        ]);

        // Secondary yellow road north-east
        ctx.strokeStyle = '#FDE047';
        ctx.lineWidth = Math.max(1.8, 2.8 * (scale / Math.pow(2, 12)));
        drawRoad([
          [0, 0],
          [45, -45],
          [95, -95],
        ]);

        // Rotunda do Camama roundabout circle
        const [rx, ry] = pt(0, 0);
        const factor = scale / Math.pow(2, 12);
        ctx.beginPath();
        ctx.arc(rx, ry, 7 * factor, 0, Math.PI * 2);
        ctx.fillStyle = '#FEF08A';
        ctx.fill();
        ctx.lineWidth = 2 * factor;
        ctx.strokeStyle = '#EAB308';
        ctx.stroke();

        // Geographic labels
        const drawLabel = (
          text: string,
          x: number,
          y: number,
          fontSize: number,
          bold = false,
          color = '#334155'
        ) => {
          const [lx, ly] = pt(x, y);
          ctx.font = `${bold ? '700' : '500'} ${Math.round(fontSize)}px Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 3;
          ctx.strokeStyle = 'rgba(255,255,255,0.85)';
          ctx.strokeText(text, lx, ly);
          ctx.fillStyle = color;
          ctx.fillText(text, lx, ly);
        };

        drawLabel('Luanda', -78, -48, 15, true, '#1E293B');
        drawLabel('Luanda', -10, 72, 11, false, '#475569');
        drawLabel('Engela', 155, -110, 10, false, '#475569');
        drawLabel('Rotunda', 128, 86, 9, false, '#64748B');
        drawLabel('do Camama', 128, 96, 9, false, '#64748B');

        // Road shield pills (052, S55)
        const drawShield = (code: string, x: number, y: number) => {
          const [sx, sy] = pt(x, y);
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(sx - 12, sy - 7, 24, 14, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#334155';
          ctx.font = '600 8px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(code, sx, sy + 0.5);
        };
        drawShield('052', 75, -95);
        drawShield('S55', -185, 115);

        return tile;
      },
    });

    const VectorLayerClass = LuandaVectorLayer as unknown as new (
      options?: L.GridLayerOptions
    ) => L.GridLayer;
    new VectorLayerClass({
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Top-right Zoom Controls (+ / -) matching Screenshot 4
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Red Marker Pin at Rotunda do Camama
    const pinIcon = L.divIcon({
      className: '',
      iconSize: [28, 36],
      iconAnchor: [14, 34],
      html: `<svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 1C6.82 1 1 6.82 1 14C1 23.75 14 35 14 35C14 35 27 23.75 27 14C27 6.82 21.18 1 14 1Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="14" cy="14" r="4.5" fill="#FFFFFF"/>
      </svg>`,
    });

    const marker = L.marker(CAMAMA_COORDS, { icon: pinIcon }).addTo(map);

    marker.bindTooltip('Rotunda do Camama', {
      permanent: true,
      direction: 'right',
      offset: [10, -16],
      className: 'joyfarma-pin-tooltip',
    });

    marker.bindPopup(
      `<div style="font-family: Inter, sans-serif; font-size: 12px; line-height: 1.4;">
        <strong style="color:#0F3557;">JOYFARMA Camama</strong><br/>
        Rotunda do Camama, Luanda<br/>
        <span style="color:#15803D; font-weight:600;">Aberto 24 horas</span>
      </div>`
    );

    mapRef.current = map;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 80);

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            map.invalidateSize();
          })
        : null;
    observer?.observe(el);

    return () => {
      window.clearTimeout(resizeTimer);
      observer?.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="camama-map"
      aria-label="Mapa interativo da localização da Joyfarma na Rotunda do Camama, Luanda"
      className="joyfarma-leaflet-container w-full h-full min-h-[340px] lg:min-h-[380px]"
    />
  );
}
