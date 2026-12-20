import { notFound } from "next/navigation";
import { GallerySlideshow } from "../../../components/gallery-slideshow";
import { findGallerySeries, galleryCategories } from "../../gallery-data";

export function generateStaticParams() {
  return galleryCategories.flatMap((category) =>
    category.series.map((series) => ({
      category: category.slug,
      series: series.slug,
    })),
  );
}

export default async function GallerySeriesPage({
  params,
}: PageProps<"/gallery/[category]/[series]">) {
  const { category: categorySlug, series: seriesSlug } = await params;
  const entry = findGallerySeries(categorySlug, seriesSlug);

  if (!entry) notFound();

  return (
    <GallerySlideshow
      categoryTitle={entry.category.title}
      categoryTitleEn={entry.category.titleEn}
      seriesTitle={entry.series.title}
      seriesTitleEn={entry.series.titleEn}
      images={entry.series.images}
    />
  );
}
