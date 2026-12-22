import Image from "next/image";
import Link from "next/link";
import { cn } from "@/app/lib/cn";

type PromoBoxProps = {
  href: string;
  image: string;
  kicker?: string;
  title: string;
  cta: string;
  external?: boolean;
  tall?: boolean;
  className?: string;
};

export function PromoBox({
  href,
  image,
  kicker,
  title,
  cta,
  external,
  tall,
  className,
}: PromoBoxProps) {
  const content = (
    <>
      <Image
        src={image}
        alt={title}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="promobox-media object-contain p-10 pb-28"
      />
      <div className="absolute inset-x-0 bottom-0 flex justify-center p-5">
        <div className="bg-white/95 px-6 py-5 text-center md:px-8">
          {kicker ? <p className="text-label text-muted">{kicker}</p> : null}
          <h3 className="text-section mt-2 text-[28px] leading-none md:text-[32px]">
            {title}
          </h3>
          <span className="btn mt-6">{cta}</span>
        </div>
      </div>
    </>
  );

  const classes = cn(
    "group relative block overflow-hidden bg-wash",
    tall ? "min-h-[420px] md:min-h-[520px]" : "min-h-[320px] md:min-h-[420px]",
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
