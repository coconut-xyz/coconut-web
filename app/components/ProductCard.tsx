import Image from "next/image";
import type { CatalogProduct } from "@/app/lib/catalog";

export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <a
      href={product.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block text-center"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4 transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4">
        <p className="text-[12px] text-muted">Coconut</p>
        <h3 className="mt-1 text-[13px] text-ink">{product.title}</h3>
        {product.price ? (
          <p className="mt-1 text-[13px] text-ink">${product.price}</p>
        ) : null}
        <span className="btn btn-outline mt-4">Shop now</span>
      </div>
    </a>
  );
}
