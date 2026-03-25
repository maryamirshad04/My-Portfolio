"use client";
import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";
import { TVModel } from "./TVModel";
import Modal from "./Modal";

export default function DigitalArtPage() {
  const [isStatic, setIsStatic] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Your 10 clips with proper formatting
  const clips = [
    {
      id: 1,
      src: "/clips/art-preview.mp4",
      title: "Can You Find Me?",
      description: "This song inspired this illustration.",
      aspectRatio: "square" // 9:16
    },
    {
      id: 2,
      src: "/clips/art-preview-2.mp4",
      title: "Obvious",
      description: "Abstract motion graphics experiment",
      aspectRatio: "square" // 16:9
    },
    {
      id: 3,
      src: "/clips/art-preview-3.mp4",
      title: "Departure Lane",
      description: "Nostalgia mixed with the old rural village",
      aspectRatio: "square"
    },
    {
      id: 4,
      src: "/clips/art-preview-4.mp4",
      title: "Safar",
      description: "As a hostellite, you are always on the road and its a bitter sweet experience.",
      aspectRatio: "square"
    },
    {
      id: 5,
      src: "/clips/art-preview-5.mp4",
      title: "Dark academia",
      description: "A ghostly touch wrapped in candle light",
      aspectRatio: "square" // 1:1
    },
    {
      id: 6,
      src: "/clips/art-preview-6.mp4",
      title: "Haunted wilderness",
      description: "Walking through a path unchosen.",
      aspectRatio: "square"
    },
    {
      id: 7,
      src: "/clips/art-preview-7.mp4",
      title: "Manga inspired",
      description: "A lil experimentation",
      aspectRatio: "square"
    },
    {
      id: 8,
      src: "/clips/art-preview-8.mp4",
      title: "Minimalist Motion",
      description: "Orange",
      aspectRatio: "square"
    },
    {
      id: 9,
      src: "/clips/art-preview-9.mp4",
      title: "Cosmic Journey",
      description: "Cyberpunk inspired UI elements",
      aspectRatio: "square"
    },
    {
      id: 10,
      src: "/clips/art-preview-10.mp4",
      title: "The Penguin",
      description: "It actually made me think (eventhough its mainstream) but why?",
      aspectRatio: "square"
    }
  ];

  const handleTVClick = () => {
    if (isStatic) return;
    setIsStatic(true);
    
    setTimeout(() => {
      setIsStatic(false);
      setShowModal(true);
      setIsPlaying(true);
    }, 5000);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsPlaying(false);
    setCurrentClipIndex(0);
  };

  const nextClip = () => {
    setCurrentClipIndex((prev) => (prev + 1) % clips.length);
  };

  const prevClip = () => {
    setCurrentClipIndex((prev) => (prev - 1 + clips.length) % clips.length);
  };

  // Get aspect ratio class for video container - SMALLER SIZE
  const getAspectRatioClass = (aspectRatio) => {
    switch(aspectRatio) {
      case "instagram":
        return "aspect-[9/16] max-w-[280px] max-h-[500px]";
      case "desktop":
        return "aspect-video max-w-[560px]";
      case "square":
        return "aspect-square max-w-[400px]";
      default:
        return "aspect-video max-w-[560px]";
    }
  };

  return (
    <section className="h-screen w-full bg-gray-900 relative overflow-hidden">
      <div className="absolute top-10 w-full text-center z-10 pointer-events-none">
        <h2 className="text-4xl font-bold text-white uppercase tracking-widest">Illustrations</h2>
        <p className="text-blue-400 mt-2">{isStatic ? "TUNING SIGNAL..." : "Click the TV to start"}</p>
      </div>

      <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Environment preset="city" />

        <Suspense fallback={null}>
          <TVModel onTVClick={handleTVClick} isStatic={isStatic} />
        </Suspense>

        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={15} blur={2} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* Pop-up for clips with smaller video size */}
      {showModal && (
        <Modal onClose={handleCloseModal}>
          <div className="relative flex flex-col items-center">
            {/* Video Container - Fixed positioning for better navigation */}
            <div className="relative flex justify-center items-center bg-black rounded-lg overflow-hidden border border-gray-700 p-4">
              <div className={getAspectRatioClass(clips[currentClipIndex].aspectRatio)}>
                <video 
                  src={clips[currentClipIndex].src}
                  controls 
                  autoPlay={isPlaying}
                  className="w-full h-full object-contain rounded-lg"
                  onEnded={nextClip}
                />
              </div>
            </div>
            
            {/* Navigation Buttons - Positioned outside the video container for better access */}
            <div className="absolute inset-y-0 left-0 flex items-center">
              <button
                onClick={prevClip}
                className="ml-2 bg-black/70 hover:bg-black/90 text-white rounded-full p-2 transition-all z-10 w-10 h-10 flex items-center justify-center shadow-lg"
                style={{ marginLeft: '10px' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
            
            <div className="absolute inset-y-0 right-0 flex items-center">
              <button
                onClick={nextClip}
                className="mr-2 bg-black/70 hover:bg-black/90 text-white rounded-full p-2 transition-all z-10 w-10 h-10 flex items-center justify-center shadow-lg"
                style={{ marginRight: '10px' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Progress Indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 rounded-full px-3 py-1 z-10">
              <span className="text-white text-xs">
                {currentClipIndex + 1} / {clips.length}
              </span>
            </div>
          </div>
          
          {/* Clip Info - Compact */}
          <div className="p-4 text-center">
            <h3 className="text-xl font-bold text-white">{clips[currentClipIndex].title}</h3>
            <p className="text-gray-400 text-sm mt-1">{clips[currentClipIndex].description}</p>
            
            {/* Thumbnail Navigation - Smaller buttons */}
            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-2 justify-center flex-wrap">
              {clips.map((clip, idx) => (
                <button
                  key={clip.id}
                  onClick={() => setCurrentClipIndex(idx)}
                  className={`px-2 py-1 rounded-full text-xs transition-all ${
                    idx === currentClipIndex 
                      ? "bg-blue-500 text-white" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}