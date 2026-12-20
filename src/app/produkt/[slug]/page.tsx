import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLink } from "../../components/arrow-link";
import { ProductPurchase } from "../../components/product-purchase";
import { findProduct, formatPrice, getOptions, products } from "../../shop/products";
import { siteRequest } from "../../../i18n/server";
import { translations } from "../../../i18n/translations";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: PageProps<"/produkt/[slug]">) {
  const { slug } = await params;
  const { locale } = await siteRequest();
  const t = translations[locale];
  const product = findProduct(slug);
  if (!product) notFound();
  const startingPrice = Math.min(...getOptions(product).map((option) => option.priceCents));

  return (
    <main className="mx-auto grid w-[min(100%,1720px)] grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)] items-start gap-[clamp(36px,7vw,110px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(70px,10vw,130px)] max-[800px]:grid-cols-1 max-[650px]:px-5">
      <div className="relative min-h-[280px] w-full bg-[var(--surface)]">
        <Image src={product.image.src} alt={locale === "en" ? product.image.altEn : product.image.alt} width={1200} height={product.kind === "book" ? 1200 : 900}
          priority sizes="(max-width: 800px) 90vw, 55vw" className="block max-h-[76svh] w-full object-contain" />
      </div>
      <section className="w-full max-w-[550px]">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.075em] text-[color:var(--muted)]">{product.kind === "print" ? t["shop.print"] : t["shop.book"]}</p>
        <h1 className="mt-4 mb-0 text-[clamp(38px,4.5vw,66px)] font-[430] leading-[1] tracking-[-0.075em]">{locale === "en" ? product.titleEn : product.title}</h1>
        <p className="mt-4 mb-0 text-[17px] text-[color:var(--foreground)]">{t["shop.from"]} {formatPrice(startingPrice, locale)}</p>
        <p className="mt-5 text-[15px] leading-[1.8] text-[#aaa9a6]">{locale === "en" ? product.descriptionEn : product.description}</p>
        <ProductPurchase product={product} />
        <div className="mt-8"><ArrowLink href={product.kind === "print" ? "/gallery" : "/publications"}>{product.kind === "print" ? t["common.backGallery"] : t["shop.publications"]}</ArrowLink></div>
      </section>
    </main>
  );
}
