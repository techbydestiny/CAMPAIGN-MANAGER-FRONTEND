import Link from "next/link";
import CampaignsSection from "@/components/CampaignSection";

export async function generateStaticParams() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/campaigns`);
  const campaigns = await res.json();

  return campaigns.map((c) => ({ slug: c.slug }));
}

export default async function CampaignPage({ params }) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/campaigns/${params.slug}`,
    { next: { revalidate: 60 } }
  );
  const campaign = await res.json();

  return (
    <div className="bg-[#181c20] h-[100vh] text-white flex justify-center">
      <div className=" w-[70%]">
        <h1 className="text-5xl my-2"> Campaigns </h1>
          <CampaignsSection campaign={campaign}/>
          <div className="flex justify-center mt-10 bg-black/30">
           <h1 className="text-2xl my-2"> <Link href='/'> {"<< Go Back"} </Link></h1>
          </div>
      </div>
    </div>
  );
}
