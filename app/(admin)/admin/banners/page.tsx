import AdminHeader from "@/components/admin/AdminHeader";
import BannerManager from "@/components/admin/BannerManager";
import { connectDB } from "@/lib/database/mongodb";
import { getBannerImageLibrary } from "@/lib/server/banner-image-library";
import { Banner } from "@/models/Banner";
export default async function BannersPage(){let banners:unknown[]=[];try{await connectDB();banners=JSON.parse(JSON.stringify(await Banner.find().sort({order:1}).lean()));}catch{}const images=await getBannerImageLibrary();return <><AdminHeader eyebrow="Creative studio" title="Homepage banners" description="Manage your responsive luxury slider using local banner artwork from public/images/banners."/><BannerManager initial={banners as never[]} images={images}/></>}
