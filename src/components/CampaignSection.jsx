"use client"
import dateFormat from "dateformat";
import Image from "next/image";
import { useState } from "react";
import { FaCheck } from "react-icons/fa";

export default function CampaignsSection({ campaign }) {
  const [IsSubmited, setIsSubmited] = useState(false);
  const [IsSubmiting, setIsSubmiting] = useState(false);
  const [email, setEmail] = useState("");

  const handleOnSubmit = (e) => {
    e.preventDefault();

    const options = {
      method: "POST",
      body: JSON.stringify({
        email,
        campaign: campaign.id,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    };

    setIsSubmiting(true);

    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/subscribers`, options)
      .then((res) => res.json())
      .then((response) => {setIsSubmited(true)})
      .catch((error) => console.log("error", error))
      .finally(() => {setIsSubmiting(false)});
  };

  return (
    <div>
      <div className="bg-[#21262b] cursor-pointer mt-5 py-5 px-5">
        <div className="flex flex-col gap-4">
          <div>
            <Image
              src={`https://res.cloudinary.com/dnkcfmp16/${campaign.logo}`}
              alt="logo"
              width={400}
              height={400}
            />
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold">{campaign.title}</h1>
            <p>{campaign.description}</p>
            <p className="text-gray-300">
              {dateFormat(
                new Date(campaign.created_at),
                "dddd, mmmm dS, yyyy, h:MM:ss TT"
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        {!IsSubmited ? (
          <form
            onSubmit={handleOnSubmit}
            className="bg-black/45 w-[70%] flex gap-2 justify-between">
            <input
              onChange={(e) => {setEmail(e.target.value)}}
              required
              type="email"
              name="email"
              className="w-[80%] px-5 py-5"
              placeholder="Subscribe to get updates to changes on this page"
            />
            <input
              type="submit"
              value={IsSubmiting ? "Please wait..." : "Subscribe"}
              className="bg-amber-500 py-5 w-[20%] font-black cursor-pointer uppercase hover:bg-amber-400 hover:scale-105 duration-300 ease-in-out"
              disabled={IsSubmiting}
            />   
    
          </form>
        ) : (
          <div className="flex flex-row gap-3 items-center">
            <FaCheck className="text-green-500" />
            <p>Thank you for your subscription</p>
          </div>
        )}
      </div>
    </div>
  );
}
