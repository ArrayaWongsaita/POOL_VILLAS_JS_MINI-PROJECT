import BookViewingForm from "@/shared/components/forms/BookViewingForm";
import { Button } from "@/shared/components/ui/button";
import ImageCarousel from "@/shared/components/ui/ImageCarousel";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div className="relative flex min-h-screen items-center flex-col justify-center bg-zinc-50 font-sans dark:bg-black">
        <ImageCarousel
          images={[
            // "/RegisterIcon4.png", // ภูเขา
            "https://picsum.photos/id/1018/1920/1080", // ธรรมชาติ
            "https://picsum.photos/id/1019/1920/1080", // ภูเขาหิมะ
            "https://picsum.photos/id/1025/1920/1080", // ป่า
            "https://picsum.photos/id/1036/1920/1080", // ทะเล
          ]}
        />
        {/* <BookViewingForm /> */}
        <div className="center-absolute text-center text-lg text-white space-y-5 px-4 w-4/5">
          <p
            className="text-xl  tracking-wider font-medium
"
          >
            LUXURY PROPERTIES IN PHUKET
          </p>
          <h1
            className=" tracking-wide  font-medium
"
          >
            Premium Pool Villas For Sale
          </h1>
          <p className="tracking-wide mt-6">
            Discover your dream home in paradise. We offer exclusive luxury pool
            villas across Phuket&#39;s most sought-after locations.
          </p>

          <Button className="px-6 py-5 bg-white hover:bg-neutral-200 text-foreground font-semibold mt-4">
            Browse Projects
          </Button>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="animate-bounce text-background ">
            <ChevronDown size={36} />
          </div>
        </div>
      </div>
    </div>
  );
}
