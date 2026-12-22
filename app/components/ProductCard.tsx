import Image from "next/image";
import type { CatalogProduct } from "@/app/lib/catalog";

export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <a
      href={product.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4">
        <p className="text-label text-black/40">{product.collection ?? "Coconut"}</p>
        <h3 className="mt-1 text-base font-medium">{product.title}</h3>
        {product.price ? (
          <p className="mt-1 text-sm text-black/60">${product.price}</p>
        ) : null}
      </div>
    </a>
  );
}
