import AdminHeader from "@/components/admin/AdminHeader";
import CategoryManager from "@/components/admin/CategoryManager";
import { connectDB } from "@/lib/database/mongodb";
import { getCategoryImageLibrary } from "@/lib/server/category-image-library";
import { Category } from "@/models/Category";

export default async function CategoriesPage() {
  let categories: unknown[] = [];
  try {
    await connectDB();
    categories = JSON.parse(
      JSON.stringify(await Category.find().sort({ order: 1, name: 1 }).lean()),
    );
  } catch {}

  const images = await getCategoryImageLibrary();

  return (
    <>
      <AdminHeader
        eyebrow="Catalog"
        title="Categories"
        description="Organise product categories and manage navigation structure."
      />
      <CategoryManager
        initial={categories as never[]}
        images={images}
      />
    </>
  );
}
