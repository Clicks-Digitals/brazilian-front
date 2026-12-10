import { cn } from "@/lib/cn";

export function BrandPattern({
  kind,
  className,
}: {
  kind: "waves" | "dots";
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={kind === "waves" ? "/assets/patterns/waves.png" : "/assets/patterns/dots.png"}
      alt=""
      aria-hidden
      draggable={false}
      className={cn("pointer-events-none select-none", className)}
    />
  );
}
