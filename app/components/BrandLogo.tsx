import Image from "next/image";
import Link from "next/link";
import { cn } from "@/app/lib/cn";

type BrandLogoProps = {
  invert?: boolean;
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ invert, className, priority }: BrandLogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center", className)} aria-label="Coconut home">
      <Image
        src="/brand/coconut-logo-black.png"
        alt="Coconut"
        width={211}
        height={35}
        priority={priority}
        className={cn("h-7 w-auto md:h-8", invert && "logo-invert")}
      />
    </Link>
  );
}
