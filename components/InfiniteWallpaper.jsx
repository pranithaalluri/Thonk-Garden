import { useRef, useState, useEffect, useCallback, useMemo } from "react";

/**
 * InfiniteWallpaper
 *
 * Props:
 *  imageUrl       – URL of the wallpaper image
 *  tileRadius     – how many tiles in each direction (default 4)
 *  showHud        – show the drag hint (default true)
 *  onWorldClick   – (worldPos: {x,y}) called when bare background is clicked (not on a child)
 *  children       – React nodes placed in world space (they pan WITH the wallpaper)
 *  className      – optional CSS class on the outer wrapper
 */
const InfiniteWallpaper = ({
  imageUrl,
  tileRadius = 4,
  showHud = true,
  onWorldClick,
  children,
  className = "",
}) => {
  const isDragging = useRef(false);
  const hasDragged = useRef(false); // distinguish a click from a drag
  const lastPos    = useRef({ x: 0, y: 0 });
  const offsetRef  = useRef({ x: 0, y: 0 }); // mirror of state for use inside callbacks

  const [offset,  setOffset]  = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });

  /* ── Load image dimensions ── */
  useEffect(() => {
    if (!imageUrl) return;
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setImgSize({ w: img.naturalWidth, h: img.naturalHeight });
  }, [imageUrl]);

  /* ── Seamless wrap math ── */
  const normalize = useCallback(
    (ox, oy) => {
      if (!imgSize.w || !imgSize.h) return { x: ox, y: oy };
      return {
        x: ((ox % imgSize.w) + imgSize.w) % imgSize.w,
        y: ((oy % imgSize.h) + imgSize.h) % imgSize.h,
      };
    },
    [imgSize]
  );

  /* ── Pointer handlers ── */
  const handleStart = (clientX, clientY) => {
    isDragging.current = true;
    hasDragged.current = false;
    lastPos.current = { x: clientX, y: clientY };
  };

  const handleMove = useCallback(
    (clientX, clientY) => {
      if (!isDragging.current) return;
      const dx = clientX - lastPos.current.x;
      const dy = clientY - lastPos.current.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) hasDragged.current = true;
      lastPos.current = { x: clientX, y: clientY };
      setOffset((prev) => {
        const next = normalize(prev.x + dx, prev.y + dy);
        offsetRef.current = next;
        return next;
      });
    },
    [normalize]
  );

  const handleEnd = () => { isDragging.current = false; };

  /* ── Click → world coordinate ── */
  const handleClick = useCallback(
    (e) => {
      if (hasDragged.current) return; // was a drag, not a click
      if (!onWorldClick || !imgSize.w) return;

      const rect    = e.currentTarget.getBoundingClientRect();
      const screenX = e.clientX - rect.left;
      const screenY = e.clientY - rect.top;

      // The grid's top-left corner (in screen space) is at:
      //   gridLeft = offset.x - imgSize.w * (tileRadius + 1)
      // So world coords = screen coords - gridOffset
      const cur      = offsetRef.current;
      const gridLeft = cur.x - imgSize.w * (tileRadius + 1);
      const gridTop  = cur.y - imgSize.h * (tileRadius + 1);

      onWorldClick({
        x: screenX - gridLeft,
        y: screenY - gridTop,
      });
    },
    [imgSize, tileRadius, onWorldClick]
  );

  /* ── Tile grid ── */
  const tiles = useMemo(() => {
    const arr = [];
    for (let row = -tileRadius; row <= tileRadius; row++)
      for (let col = -tileRadius; col <= tileRadius; col++)
        arr.push({ row, col, key: `${row}_${col}` });
    return arr;
  }, [tileRadius]);

  const gridLeft = offset.x - imgSize.w * (tileRadius + 1);
  const gridTop  = offset.y - imgSize.h * (tileRadius + 1);

  if (!imageUrl) return <div style={{ color: "white" }}>No image provided</div>;

  return (
    <div
      className={className}
      onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => { e.preventDefault(); handleMove(e.touches[0].clientX, e.touches[0].clientY); }}
      onTouchEnd={handleEnd}
      onClick={handleClick}
      style={{
        width:      "100%",
        height:     "100%",
        overflow:   "hidden",
        cursor:     isDragging.current ? "grabbing" : "grab",
        userSelect: "none",
        position:   "relative",
      }}
    >
      {/* ── World container: tiles + flowers all live here ── */}
      <div
        style={{
          position: "absolute",
          left: gridLeft,
          top:  gridTop,
          // width/height are irrelevant; children position themselves absolutely inside
        }}
      >
        {/* Wallpaper tiles */}
        {tiles.map(({ row, col, key }) => (
          <img
            key={key}
            src={imageUrl}
            alt=""
            draggable={false}
            style={{
              position:      "absolute",
              left:          (col + tileRadius) * imgSize.w,
              top:           (row + tileRadius) * imgSize.h,
              width:         imgSize.w,
              height:        imgSize.h,
              pointerEvents: "none",
              display:       "block",
            }}
          />
        ))}

        {/* Flowers / children — planted in world space, pan with the wallpaper */}
        {imgSize.w > 0 && children}
      </div>

      {/* HUD — fixed on screen */}
      {showHud && <div style={hudStyle}>🌿 Click to plant · drag to wander</div>}
    </div>
  );
};

const hudStyle = {
  position:       "absolute",
  bottom:         24,
  left:           "50%",
  transform:      "translateX(-50%)",
  background:     "rgba(0,0,0,0.45)",
  backdropFilter: "blur(10px)",
  color:          "#fff",
  padding:        "8px 20px",
  borderRadius:   999,
  fontSize:       13,
  fontFamily:     "Georgia, serif",
  letterSpacing:  "0.04em",
  pointerEvents:  "none",
  whiteSpace:     "nowrap",
};

export default InfiniteWallpaper;
