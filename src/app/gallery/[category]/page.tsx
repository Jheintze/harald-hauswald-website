import { notFound } from "next/navigation";
import { GalleryOverview } from "../../components/gallery-overview";
import { galleryCategories } from "../gallery-data";

export function generateStaticParams() {
  return galleryCategories.map((category) => ({ category: category.slug }));
}

export default async function GalleryCategoryPage({ params }: PageProps<"/gallery/[category]">) {
  const { category } = await params;
  if (!galleryCategories.some((item) => item.slug === category)) notFound();
  return <GalleryOverview categorySlug={category} />;
}
