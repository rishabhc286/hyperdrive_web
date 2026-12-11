import Image from "next/image";
import mark from "@/public/logo-mark.png";

interface LogoMarkProps {
  /** Set the height; the width follows the mark's shape. */
  className?: string;
}

/** HyperDrive mark: the "H", its orbit and the cloud, for dark backgrounds. Decorative: the name is always next to it. */
export function LogoMark({ className = "h-5 w-auto" }: LogoMarkProps) {
  return <Image src={mark} alt="" width={84} loading="eager" className={className} />;
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-ink">
      <LogoMark />
      <span className="text-[15px] font-medium tracking-tight">HyperDrive</span>
    </span>
  );
}
