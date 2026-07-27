"use client";
import React from "react";
import { Link2 } from "lucide-react";

interface ImageCardProps {
  src: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  alt: string;
  cdnUrl?: string;
  filename?: string;
  title?: string;
  description?: string;
  originalSize?: number;
  optimizedSize?: number;
  onDownload?: () => void;
  onCopyUrl?: () => void;
  onViewDetails?: () => void;
}

function ImageCard({
  src,
  status,
  alt,
  cdnUrl,
  filename,
  title,
  description,
  originalSize,
  optimizedSize,
  onDownload,
  onCopyUrl,
  onViewDetails,
}: ImageCardProps) {
  const [error, setError] = React.useState(false);

  const statusConfig: Record<
    "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED",
    { label: string; className: string; icon?: React.ReactNode }
  > = {
    PENDING: {
      label: "QUEUED",
      className: "bg-blue-500 ",
    },
    PROCESSING: {
      label: "PROCESSING",
      className: "border-blue-200 bg-blue-50 text-blue-700",
    },
    COMPLETED: {
      label: "COMPLETED",
      className: "border-green-200 bg-green-50 text-green-700",
    },
    FAILED: {
      label: "FAILED",
      className: "border-red-200 bg-red-50 text-red-700",
    },
  };

  const savedSpace =  originalSize && optimizedSize ? originalSize - optimizedSize : undefined;

  return (
    <article className="flex flex-col rounded-2xl border border-amber-300">
      <div className={`${statusConfig[status].className} h-5`}></div>
      <div>{/* image */}</div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        {cdnUrl && (
          <a
            href={cdnUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
          >
            <Link2 className="h-4 w-4" />
            View Image
          </a>
        )}

        {savedSpace !== undefined && (
          <p className="text-sm text-gray-500">
            Saved Space: {(savedSpace / 1000000).toFixed(2)} MB
          </p>
        )}
      </div>
      
    </article>
  );
}

export default ImageCard;
