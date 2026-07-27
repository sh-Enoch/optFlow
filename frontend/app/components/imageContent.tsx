import React from "react";
import Image from "next/image";
import { Link2 } from "lucide-react";

interface imageContentProps {
  imageUrl: string;
  description: string;
  cdnUrl: string;
  imageTitle: string;
}

function ImageContent({
  imageUrl,
  description,
  cdnUrl,
  imageTitle,
}: imageContentProps) {
  const imageLink =
    "https://images.unsplash.com/photo-1784229131433-8e8e0a243284?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8";
  return (
    <article className="space-y-4 rounded-2xl bg-gray-300">
      <div className="relative">
        {/* <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-t-2xl">
          <span className="text-white font-bold text-xl">Hover Me</span>
        </div> */}
        <span className="bg-blue-500 absolute top-6 right-6 rounded-full px-3 py-1 text-white shadow-sm text-sm">
          {" "}
          NEW IMAGE
        </span>
        <Image
          src={imageUrl}
          alt="Image"
          width={500}
          height={300}
          className="w-full object-cover h-auto rounded-t-2xl"
        />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-2xl">{imageTitle}</h3>
        <p className="text-sm leading-relaxed text-gray-500">{description}</p>
        <span className="flex items-center gap-2 text-blue-500 hover:text-blue-900 transition-colors cursor-pointer">
          <Link2 className="w-4 h-4" />
          View Image
        </span>
      </div>
    </article>
  );
}

export default ImageContent;
