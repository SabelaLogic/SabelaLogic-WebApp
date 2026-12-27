// Server-rendered decorative shapes for the weighted scroll layer.
// The shapes are plain HTML/CSS (no client JavaScript of their own). The
// shared motion engine (WeightedMotion.tsx) finds them by data attribute and
// moves them with the page scroll. Without JavaScript, or with reduced
// motion, they simply rest in their composed positions.

export type DriftVariant =
  | "glide-lines"
  | "scrub-columns"
  | "parallax-blocks"
  | "mirror-diagonals"
  | "stagger-rails"
  | "drift-blocks";

export function ScrollDriftField({
  variant,
  tone = "dark",
}: {
  variant: DriftVariant;
  tone?: "dark" | "light";
}) {
  const items: React.ReactNode[] = [];

  if (variant === "glide-lines") {
    // Parallel horizontal rules; alternate lines glide in opposite directions
    // and carry on briefly after the scroll slows, then ease back.
    for (let i = 0; i < 6; i++) {
      items.push(
        <span
          key={i}
          className="wm-shape wm-hline"
          data-wm="glide"
          data-wm-i={i}
          style={{ top: `${8 + i * 16}%`, left: 0, right: 0 }}
        />,
      );
    }
  } else if (variant === "scrub-columns") {
    // Tall parallel columns that rise and fall directly with scroll position.
    for (let i = 0; i < 5; i++) {
      items.push(
        <span
          key={i}
          className="wm-shape wm-column"
          data-wm="scrub"
          data-wm-i={i}
          style={{ right: `${4 + i * 7}%`, height: `${38 + (i % 2) * 18}%` }}
        />,
      );
    }
  } else if (variant === "parallax-blocks") {
    // Large flat blocks drifting vertically at different depths.
    const blocks = [
      { left: "3%", top: "12%", w: 120, h: 120, d: 1 },
      { right: "6%", top: "30%", w: 180, h: 90, d: 0.55 },
      { left: "8%", bottom: "10%", w: 90, h: 160, d: 1.4 },
      { right: "14%", bottom: "18%", w: 70, h: 70, d: 0.8 },
    ];
    blocks.forEach((b, i) => {
      items.push(
        <span
          key={i}
          className="wm-shape wm-block"
          data-wm="parallax"
          data-wm-i={i}
          data-wm-depth={b.d}
          style={{ left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.w, height: b.h }}
        />,
      );
    });
  } else if (variant === "mirror-diagonals") {
    // Mirrored diagonal bands: the left side travels one way, the right side
    // the opposite way, locked to the same scroll position.
    for (let i = 0; i < 4; i++) {
      items.push(
        <span
          key={`l${i}`}
          className="wm-shape wm-diag wm-diag-left"
          data-wm="mirror"
          data-wm-i={i}
          data-wm-side="-1"
          style={{ left: `${-6 + i * 5}%`, top: `${10 + i * 20}%` }}
        />,
      );
      items.push(
        <span
          key={`r${i}`}
          className="wm-shape wm-diag wm-diag-right"
          data-wm="mirror"
          data-wm-i={i}
          data-wm-side="1"
          style={{ right: `${-6 + i * 5}%`, top: `${10 + i * 20}%` }}
        />,
      );
    }
  } else if (variant === "stagger-rails") {
    // Evenly spaced vertical rails that slide in one after another, in step.
    for (let i = 0; i < 9; i++) {
      items.push(
        <span
          key={i}
          className="wm-shape wm-rail"
          data-wm="stagger"
          data-wm-i={i}
          style={{ left: `${6 + i * 11}%` }}
        />,
      );
    }
  } else if (variant === "drift-blocks") {
    const blocks = [
      { left: "2%", top: "20%", w: 64, h: 64, d: 1.2 },
      { right: "3%", top: "8%", w: 110, h: 48, d: 0.7 },
      { right: "8%", bottom: "12%", w: 56, h: 56, d: 1 },
    ];
    blocks.forEach((b, i) => {
      items.push(
        <span
          key={i}
          className="wm-shape wm-block"
          data-wm="parallax"
          data-wm-i={i}
          data-wm-depth={b.d}
          style={{ left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.w, height: b.h }}
        />,
      );
    });
  }

  return (
    <div className={`wm-field wm-tone-${tone}`} data-wm-field={variant} aria-hidden="true">
      {items}
    </div>
  );
}
