import AdminHeader from "@/components/admin/AdminHeader";
import ProductManager from "@/components/admin/ProductManager";
import { connectDB } from "@/lib/database/mongodb";
import { getProductImageLibrary } from "@/lib/server/product-image-library";
import { Product } from "@/models/Product";

export default async function ProductsPage() {
  let products: unknown[] = [];

  try {
    await connectDB();
    products = JSON.parse(
      JSON.stringify(await Product.find().sort({ createdAt: -1 }).lean()),
    );
  } catch {
    products = [];
  }

  const imageLibrary = await getProductImageLibrary();

  return (
    <>
      <AdminHeader
        eyebrow="Catalog management"
        title="Products"
        description="Create and edit products, then select their images directly from public/images/products."
      />
      <ProductManager initial={products as never[]} imageLibrary={imageLibrary} />
    </>
  );
}
