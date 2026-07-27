"use client";
import React, { useState } from "react";
import StatCard from "@/app/components/StatCard";
import Button from "@/app/components/Button";
import { useAuth } from "@/contexts/AuthContext";
// import ImageCard from "@/app/components/imageContent";
import ImageContent from "@/app/components/imageContent";
import UploadImage from "@/app/components/modals/UploadImage";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const displayName = user?.username?.split("@")[0] || "there";
  const [isOpen, setIsOpen] = useState(false);

  const stats = [
    { title: "Total uploads", value: "1,234" },
    { title: "Saved space in GB", value: "567.89" },
    { title: "Active pipelines", value: "12" },
  ];

  const recents = [
    {
      imageUrl:
        "https://images.unsplash.com/photo-1784229131433-8e8e0a243284?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8",
      description: "just wow",
      cdnUrl: "",
      imageTitle: "It's Complicated",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1778470075441-8b2c7ce123b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDd8fHxlbnwwfHx8fHw%3D",
      description: "beautiful flowers",
      cdnUrl: "",
      imageTitle: "Flowers",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1778385192347-d70df6a674f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDl8fHxlbnwwfHx8fHw%3D",
      description: "dream parking lot to upstairs",
      cdnUrl: "",
      imageTitle: "Cars on Parking lot",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1784452344813-8d05bbf68038?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDU1fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D",
      description: "get to know the real water benders",
      cdnUrl: "",
      imageTitle: "Katara",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1778120227278-b1f9031223e9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDUxfDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D",
      description: "Guess the song i am singing tuone",
      cdnUrl: "",
      imageTitle: "Nd3gee",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1784496087008-25f34473edd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDM5fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D",
      description: "I know i am a meme",
      cdnUrl: "",
      imageTitle: "Meme Donkey",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1769917204803-9f01b2ab503d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMTd8fHxlbnwwfHx8fHw%3D",
      description: "Wowed by this",
      cdnUrl: "",
      imageTitle: "Dry and beautiful",
    },
  ];

  return (
    <div className="p-8 flex-1">
      <div className="flex flex-col gap-2">
        <p className="text-sm text-gray-500">
          Welcome back{user ? `, ${displayName}` : ""}.
        </p>
        <h1 className="text-4xl font-bold text-gray-900">My Dashboard</h1>
        {isLoading && (
          <p className="text-sm text-gray-500">Loading your account...</p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {stats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} />
        ))}
      </div>
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-gray-900">
            Recent Activity
          </h2>
          <span className="text-sm text-gray-500">Updated just now</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recents.map((image) => (
            <ImageContent
              key={image.cdnUrl}
              imageUrl={image.imageUrl}
              description={image.description}
              imageTitle={image.imageTitle}
              cdnUrl={image.cdnUrl}
            />
          ))}
        </div>
      </div>
      <div className="mt-8 flex items-center justify-center">
        <Button variant="primary" size="lg" onClick={() => setIsOpen(true)}>
          Upload New File
        </Button>
      </div>{" "}
      {isOpen && (
        <UploadImage onClose={() => {setIsOpen(false)}}/>
      )}
    </div>
  );
}
