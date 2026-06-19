import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <div
      className="flex flex-col justify-center min-h-screen text-white"
      style={{
        backgroundImage: "url('/assets/Banner.png')",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">
            Discover Your Next Adventure
          </h1>
          <p className="mb-5">
            Explore breathtaking destinations and create unforgettable memories
            with our curated travel experiences.
          </p>
          <div className="space-x-3">
            <Link href={"/"}>
              <button className="btn btn-info text-white">
                EXPLORE NOW <MoveRight />
              </button>
            </Link>
            <Link href={"/"}>
              <button className="btn btn-outline">VIEW DESTINATION</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
