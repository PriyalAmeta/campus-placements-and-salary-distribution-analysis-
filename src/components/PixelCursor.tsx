import { useEffect, useState } from 'react';

export function PixelCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    if (!finePointerQuery.matches) return;

    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, select, summary');
      setHoveringInteractive(Boolean(interactive));
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  if (!enabled || !visible) return null;

  const scale = clicking ? 0.88 : hoveringInteractive ? 1.12 : 1;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
        transformOrigin: 'top left',
      }}
    >
      {/* Crisp 16x16 pixel-art pointer SVG anchored strictly at hotspot (0, 0) */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer crisp white contrast halo pixels so black cursor reads cleanly over dark UI */}
        <path
          d="M0 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2H7v2h1v2H6v1H5v-2H4v-2H3v1H2v1H0V0z"
          fill="#FFFFFF"
        />
        {/* Primary black pixelated arrow body */}
        <path
          d="M1 1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v2h1v2H5v-2H4v-2H3v1H2v1H1V1z"
          fill="#0B0B0B"
        />
        {/* Subtle acid-yellow pixel accent inside core when hovering clickable controls */}
        {hoveringInteractive && (
          <path d="M2 3h1v1h1v1h1v1h1v1H4v1H3v1H2V3z" fill="#E2FF00" />
        )}
      </svg>
    </div>
  );
}
