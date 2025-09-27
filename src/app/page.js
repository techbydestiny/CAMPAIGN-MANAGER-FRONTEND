import HomePage from "@/components/HomePage";

export const metadata = {
  title: "Campaign Manager : | Home",
  description: "This is the homepage of my awesome Next.js app.",
};

export default async function Home() {
  let data = []
  let error = null

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/campaigns`);
    if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
   }
    data = await response.json();


  } catch (err){
    console.log('err :>>', err);
    error = err.message?err.message: "Something Went Wrong"
  }


  return (
   <div>
    <HomePage data={data} error={error}/>
   </div>
  );
}
