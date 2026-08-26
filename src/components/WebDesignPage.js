"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "EnvGuard",
    description:
      "A zero-knowledge platform for securely storing and sharing environment variables with your team.",
    images: [
      "/images/webdesign/EnvGuard/landing.png",
      "/images/webdesign/EnvGuard/landing1.png",
      "/images/webdesign/EnvGuard/landing2.png",
      "/images/webdesign/EnvGuard/landing3.png",
      "/images/webdesign/EnvGuard/landing4.png",
      "/images/webdesign/EnvGuard/landing5.png",
      "/images/webdesign/EnvGuard/login.png",
      "/images/webdesign/EnvGuard/dashboard.png",
      "/images/webdesign/EnvGuard/project.png",
      "/images/webdesign/EnvGuard/variable.png",
      "/images/webdesign/EnvGuard/compare.png",
      "/images/webdesign/EnvGuard/compare2.png",
      "/images/webdesign/EnvGuard/cli.png",
      "/images/webdesign/EnvGuard/cli2.png",
      "/images/webdesign/EnvGuard/cli3.png",
      "/images/webdesign/EnvGuard/cli4.png",
    ],
  },
  {
    id: 2,
    title: "Hypewall",
    description:
      "HypeWall is a free, aesthetic, customizable canvas to appreciate people with style, not templates.",
    images: [
      "/images/webdesign/Hypewall/cover.png",
      "/images/webdesign/Hypewall/menu.png",
      "/images/webdesign/Hypewall/dropdown.png",
      "/images/webdesign/Hypewall/Board.png",
      "/images/webdesign/Hypewall/message.png",
      "/images/webdesign/Hypewall/darkacademia.png",
      "/images/webdesign/Hypewall/classic.png",
      "/images/webdesign/Hypewall/cottage.png",
      "/images/webdesign/Hypewall/cyberpunk.png",
      "/images/webdesign/Hypewall/retro.png",
    ],
  },
  {
    id: 3,
    title: "EventEase",
    description:
      "A modern event management platform engineered for clarity, scalability, and seamless user experience.",
    images: [
      "/images/webdesign/EventEase/landing.png",
      "/images/webdesign/EventEase/landing2.png",
      "/images/webdesign/EventEase/landing3.png",
      "/images/webdesign/EventEase/dashboard.png",
      "/images/webdesign/EventEase/event.png",
      "/images/webdesign/EventEase/invite.png",
      "/images/webdesign/EventEase/vendor.png",
    ],
  },
];

export default function WebDesignPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});

  // Memoize projects to prevent re-creation
  const memoizedProjects = useMemo(() => projects, []);

  const openModal = useCallback((project) => {
    setSelectedProject(project);
    setCurrentIndex(0);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
    document.body.style.overflow = "auto";
  }, []);

  const prevImage = useCallback(
    (e) => {
      e.stopPropagation();
      if (selectedProject) {
        setCurrentIndex((prev) =>
          prev === 0 ? selectedProject.images.length - 1 : prev - 1
        );
      }
    },
    [selectedProject]
  );

  const nextImage = useCallback(
    (e) => {
      e.stopPropagation();
      if (selectedProject) {
        setCurrentIndex((prev) =>
          prev === selectedProject.images.length - 1 ? 0 : prev + 1
        );
      }
    },
    [selectedProject]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedProject) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") prevImage(e);
      if (e.key === "ArrowRight") nextImage(e);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, closeModal, prevImage, nextImage]);

  // Handle image errors – mark the image as failed so we can unoptimize it
  const handleImageError = useCallback((projectId, imageIndex) => {
    setImageErrors((prev) => ({
      ...prev,
      [`${projectId}-${imageIndex}`]: true,
    }));
  }, []);

  // Helper to get the correct image URL with fallback
  const getImageSrc = useCallback((project, index) => {
    const key = `${project.id}-${index}`;
    // If error occurred, use the raw URL bypassing Next.js optimization
    if (imageErrors[key]) {
      return project.images[index];
    }
    return project.images[index];
  }, [imageErrors]);

  return (
    <section
      id="webdesign"
      className="bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          Web Design
        </h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto mt-2 mb-8"></div>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Click a project to explore the full UI flow.
        </p>
      </div>

      {/* Grid of project thumbnails */}
      <div className="grid gap-8 md:grid-cols-3">
        {memoizedProjects.map((project) => (
          <div
            key={project.id}
            className="group relative bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105"
            onClick={() => openModal(project)}
          >
            <div className="relative h-48 w-full">
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
                quality={85}
                onError={() => handleImageError(project.id, 0)}
                unoptimized={
                  imageErrors[`${project.id}-0`] === true
                }
              />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {project.description}
              </p>
            </div>
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-lg font-semibold">View Gallery</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-4xl w-full bg-white dark:bg-gray-800 rounded-lg shadow-2xl overflow-hidden transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 z-10 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition"
              aria-label="Close modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Image display */}
            <div className="relative h-96 md:h-[500px] w-full">
              <Image
                src={getImageSrc(selectedProject, currentIndex)}
                alt={`${selectedProject.title} - screenshot ${currentIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-contain"
                quality={90}
                onError={() =>
                  handleImageError(selectedProject.id, currentIndex)
                }
                unoptimized={
                  imageErrors[`${selectedProject.id}-${currentIndex}`] === true
                }
              />
            </div>

            {/* Navigation arrows */}
            {selectedProject.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
                  aria-label="Previous image"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
                  aria-label="Next image"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}

            {/* Image counter */}
            <div className="p-4 bg-white dark:bg-gray-800 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {selectedProject.title} – {currentIndex + 1} /{" "}
                {selectedProject.images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}