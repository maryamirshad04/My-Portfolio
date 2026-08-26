"use client";
import Link from "next/link";

export default function ProjectPage() {
  return (
    <section
      id="project"
      className="bg-white dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          Projects
        </h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto mt-2 mb-8"></div>
      </div>

      {/* Horizontal scroll container for project cards */}
      <div className="overflow-x-auto pb-4">
        <div className="grid gap-8 md:grid-cols-3 min-w-max md:min-w-0">
          {/* -------- NEW PROJECTS (first three) -------- */}

          {/* 1. EnvGuard */}
          <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              EnvGuard
            </h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              A full-stack tool for teams to store, organize, and share
              environment variables without emailing plaintext secrets. Features
              role‑based access, encrypted variables, audit logs, and a CLI.
            </p>
            <div className="mb-2">
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                React
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Next.js
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Node.js
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Express
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Supabase
              </span>
            </div>
            <a
              href="https://github.com/maryamirshad04/EnvGuard"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Click here
            </a>
          </div>

          {/* 2. EventEase */}
          <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              EventEase
            </h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              A modern event management platform built with React + Vite and a
              Node.js/Express backend. Create, organize, and manage events with
              a clean, scalable architecture.
            </p>
            <div className="mb-2">
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                React
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Vite
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Node.js
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Express
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                MongoDB
              </span>
            </div>
            <a
              href="https://github.com/maryamirshad04/EventEase"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Click here
            </a>
          </div>

          {/* 3. HypeWall */}
          <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              HypeWall
            </h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              A free, aesthetic appreciation board with Gen‑Z energy. Create
              beautiful boards with custom themes, real‑time updates, and a
              two‑link system for sharing and viewing messages.
            </p>
            <div className="mb-2">
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                React
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Next.js
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                JavaScript
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                HTML/CSS
              </span>
            </div>
            <a
              href="https://github.com/maryamirshad04/HypeWall"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Click here
            </a>
          </div>

          {/* -------- EXISTING PROJECTS (next three) -------- */}

          {/* 4. Explore Pakistan */}
          <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Explore Pakistan
            </h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              ExplorePakistan is a fully functional web application tailored for
              foreign travelers to Pakistan. It uses Node.js and Java for
              backend, JavaScript for frontend, and Firebase as its database.
            </p>
            <div className="mb-2">
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                React
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Java
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Springboot
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Firebase
              </span>
            </div>
            <a
              href="https://github.com/maryamirshad04/ExplorePakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Click here
            </a>
          </div>

          {/* 5. Peak Saver */}
          <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Peak Saver
            </h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              PeakSaver is a C++ desktop application built with .NET WinForms to
              help users monitor and optimize household electricity usage based
              on district‑specific peak hours. It generates personalized energy
              schedules, estimates bills, and provides a secure dashboard.
            </p>
            <div className="mb-2">
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Gimp
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Sql
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                C++
              </span>
            </div>
            <a
              href="https://github.com/maryamirshad04/Peak-Saver"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Click here
            </a>
          </div>

          {/* 6. AVWM */}
          <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              AVWM
            </h5>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              AVWM is a React web application for food ordering and
              reservations. It features full SQL database management to handle
              user data, orders, and booking efficiently.
            </p>
            <div className="mb-2">
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                React
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Node.js
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                JavaScript
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-200">
                Sql
              </span>
            </div>
            <a
              href="https://github.com/maryamirshad04/AVWM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Click here
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}