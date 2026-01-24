"use client";
import Link from "next/link";
import Image from "next/image";
export default function DigitalArtPage() {
  const artworks = [
    {
      id: 1,
      title: "Abstract Portrait",
      description: "A digital illustration exploring color, emotion, and form.",
      image: "/image1.jpeg"
    },
    {
      id: 2,
      title: "Concept Landscape",
      description: "A concept environment designed for mood and storytelling.",
      image: "/image2.jpeg"
    },
    {
      id: 3,
      title: "Dark Academia",
      description: "Digital art with dark academia flair.",
      image: "/image3.jpeg"
    },
    {
      id: 4,
      title: "Village Train",
      description: "Playing with colors and nostalgia of childhood trains.",
      image: "/image4.jpeg"
    },
    {
      id: 5,
      title: "Digital Surrealism",
      description: "Exploring the boundaries of reality and imagination.",
      image: "/image5.jpeg"
    },
    {
      id: 6,
      title: "Urban Dreams",
      description: "Futuristic cityscape with neon aesthetics.",
      image: "/image6.jpeg"
    },
    {
      id: 7,
      title: "Minimalist Study",
      description: "Simplicity and negative space in harmony.",
      image: "/image7.jpeg"
    }
  ];

  return (
    <section
      id="digital-art"
      className="bg-white dark:bg-gray-900 py-12 overflow-hidden"
    >
      <div className="text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          Digital Art
        </h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto mt-2 mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A small collection of my digital artwork and visual experiments.
        </p>
      </div>

      <div className="relative mt-10">
        <div className="flex overflow-x-auto gap-6 px-4 sm:px-6 lg:px-8 pb-6 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {artworks.map((artwork) => (
            <div
              key={artwork.id}
              className="flex-shrink-0 w-80 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 overflow-hidden snap-center transition-transform hover:scale-105"
            >
              <div className="relative w-full h-64 bg-gray-200 dark:bg-gray-700">
                <Image
                  src={artwork.image}
                  alt={artwork.title}
                  width={320}
                  height={256}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <h5 className="text-xl font-bold text-gray-900 dark:text-white">
                  {artwork.title}
                </h5>
                <p className="mt-2 text-gray-700 dark:text-gray-400">
                  {artwork.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}