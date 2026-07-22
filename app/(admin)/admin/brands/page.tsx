import AdminHeader from "@/components/admin/AdminHeader";
import BrandManager from "@/components/admin/BrandManager";
import { connectDB } from "@/lib/database/mongodb";
import { getBrandImageLibrary } from "@/lib/server/brand-image-library";
import { Brand } from "@/models/Brand";

export default async function BrandsPage() {
  let brands: unknown[] = [];
  try {
    await connectDB();
    brands = JSON.parse(
      JSON.stringify(await Brand.find().sort({ order: 1, name: 1 }).lean()),
    );
  } catch {}

  const images = await getBrandImageLibrary();

  return (
    <>
      <AdminHeader
        eyebrow="Catalog"
        title="Brands"
        description="Manage brand identities, logos and brand-level product assignments."
      />
      <BrandManager initial={brands as never[]} images={images} />
    </>
  );
}
