import "./portrait.css";

/** Head-and-shoulders crops of the existing demo photos. Positioned with a
 * background so the crop is the same in every browser. Decorative: the name
 * always appears in the text beside it. */
const crops = {
  matt: { file: "demo-matt", size: "340%", position: "73% 8%" },
  marta: { file: "demo-marta-done", size: "360%", position: "84% 14%" },
  john: { file: "demo-john", size: "330%", position: "24% 0%" },
  zoe: { file: "demo-maria", size: "400%", position: "24% 6%" },
  sarah: { file: "demo-anna", size: "260%", position: "30% 6%" },
} as const;
export type PortraitName = keyof typeof crops;

export function Portrait({ name, className = "" }: { name: PortraitName; className?: string }) {
  const crop = crops[name];
  return (
    <span
      className={`ps-portrait ${className}`.trim()}
      aria-hidden="true"
      style={{
        backgroundImage: `url(/images/${crop.file}.webp)`,
        backgroundSize: crop.size,
        backgroundPosition: crop.position,
      }}
    />
  );
}
