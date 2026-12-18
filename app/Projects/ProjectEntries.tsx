import React from "react";
import Link from 'next/link';
import Image from "next/image";
import { IoLogoGithub } from "react-icons/io";
import { FaLink } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // swiper styles :D
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

import { getIconElement } from "../utils/icons";

export interface ProjectElement {
    thumbnail?: string[];
    imgWidth?: number;
    imgHeight?: number;
    title: string;
    date: string;
    description: string;
    repo: string;
    link: string;
    tools?: string;
}

export const PROJECTS = [
    {
        thumbnail: ["/thumbnails/sbuhacks-2026-18.jpg",
            "/thumbnails/sbuhacks-setup.png",
            "/thumbnails/sbuhacks-2026-100.jpg"],
        imgWidth: 1916,
        imgHeight: 1196,
        title: "Relay Rhythm",
        date: "October 2026",
        description:
            "1st Overall at SBUHacks 2026 and won $1000 and a PC\nWe built a hardware focused project. The guitar amp sends audio signals to a computer, the computer processes the audio to detect the beat and triggers a solenoid to physically play the drum in rhythm. ",
        repo: "https://github.com/kevdarby/sbuhacks2026",
        link: "https://devpost.com/software/relay-rhythm",
        tools: "C#, Unity Game Engine",
    },
    {
        thumbnail: ["/thumbnails/Hack-n-Snacks-1.png",
            "/thumbnails/Hack-n-Snacks-2.png",
            "/thumbnails/Hack-n-Snacks-3.png",
            "/thumbnails/Hack-n-Snacks-4.png",
            "/thumbnails/Hack-n-Snacks-5.png"],
        imgWidth: 1916,
        imgHeight: 1196,
        title: "Hack 'N Snacks",
        date: "February 2025",
        description:
            "2nd in Best Beginner Hacks at HopperHacks\nA 2D platformer that teaches players about nutrition through exploring levels and encountering variety of foods, learning about their calories and nutrients as they go. At the end, they receive a nutrition summary based on what they ate.",
        repo: "https://github.com/karzhao/HackNSnacks",
        link: "https://hacknsnacks.karenzhao.dev/",
        tools: "C#, Unity Game Engine",
    },
    {
        thumbnail: ["/thumbnails/portfolio.png"],
        imgWidth: 3100,
        imgHeight: 1938,
        title: "Portfolio Website",
        date: "November 2024",
        description:
            "This very website using TypeScript and React",
        repo: "https://github.com/karenz710/karen-zhao",
        link: "#",
        tools: "TypeScript, React, NextJS, TailwindCSS",
    },
    {
        thumbnail: ["/thumbnails/playlist-app.jpg"],
        imgWidth: 1080,
        imgHeight: 1806,
        title: "Android Playlist App",
        date: "November 2024",
        description:
            "An android app to manage a playlist including features to add, remove, play, shuffle, clear and navigate songs with a cursor-based system.",
        repo: "https://github.com/karenz710/playlist",
        link: "#",
        tools: "Java, Android SDK"
    },
    {
        thumbnail: ["/thumbnails/elephant.jpg"],
        imgWidth: 2372,
        imgHeight: 2957,
        title: "Robotic Drawing Elephant",
        date: "December 2023",
        description:
            "2nd Best Toy Robot - team of 4\nAn autonomous toy elephant as a creative companion for children. The toy draws different drawings (based on detected colors) using a 5-bar-linkage mechanism controlled by an inverse kinematics algorithm. Activates ear-flapping mechanism after completing a drawing.",
        repo: "#",
        link: "https://youtu.be/0WQdedVliMQ?si=aMX37DOdIzCsKPzG",
        tools: "Arduino",
    },
];


const ProjectEntries = ({
    thumbnail,
    imgWidth,
    imgHeight,
    title,
    date,
    description,
    repo,
    link,
    tools,
}: ProjectElement) => {
    return (
        <div className="w-full max-w-4xl h-96 mb-8 bg-emerald-700/30 rounded-lg border border-gray-300 max-[768px]:h-auto max-[768px]:mb-4">
            <div className="grid grid-cols-2 h-full max-[768px]:grid-cols-1 max-[768px]:h-auto">
                {/* Left Side: IMAGE carousel :)*/}
                <div className="relative w-full h-full max-[768px]:h-auto">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation // enables arrows
                        pagination={{ clickable: true }} // dots
                        loop // circular array !
                        grabCursor // swiping
                        className="h-full max-[768px]:h-auto max-[768px]:[&_.swiper-wrapper]:h-auto"
                    >
                        {thumbnail?.map((imgSrc, index) => (
                            <SwiperSlide key={index} className="max-[768px]:!h-auto">
                                <Image
                                    src={imgSrc || "/thumbnails/default-thumbnail.png"}
                                    alt={title}
                                    width={imgWidth || 600}
                                    height={imgHeight || 400}
                                    className="absolute inset-0 w-full h-full object-contain p-4 max-[768px]:static max-[768px]:h-auto max-[768px]:max-h-[50svh]"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/*Right Side: CONTENT */}
                <div className="flex flex-col justify-between p-3 mr-5 h-full max-[768px]:p-4 max-[768px]:pt-0 max-[768px]:mr-0 max-[768px]:h-auto max-[768px]:text-center">
                    {/* Title*/}{/* Date and Git*/}
                    <div className="flex flex-col items-center justify-center mb-4 max-[768px]:mb-0">
                        <h2 className="text-xl font-bold text-gray-300 mb-1">{title}</h2>
                        <div className="flex items-center gap-3">
                            <span className="text-gray-300 text-sm">{date}</span>
                            {repo !== "#" && (
                                <Link href={repo}>
                                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white font-medium text-emerald-900 hover:bg-gray-300">
                                        <IoLogoGithub size={24} />
                                    </button>
                                </Link>
                            )}
                            {link !== "#" && (
                                <Link href={link}>
                                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white font-medium text-emerald-900 hover:bg-gray-300">
                                        <FaLink size={18} />
                                    </button>
                                </Link>
                            )}
                        </div>
                        <div
                            className="divider before:border-b-[1.5px] before:border-teal-900 after:border-b-[1.5px]  after:border-teal-900 my-1 w-full"
                        />
                        <div className="overflow-auto">
                            <p className="mt-2 text-gray-300 text-center leading-relaxed">
                                {description.split("\n").map((line, index) => (
                                    <React.Fragment key={index}>
                                        {line}
                                        <br />
                                    </React.Fragment>
                                ))}</p>
                        </div>
                    </div>
                    {/* Tech stack*/}
                    {tools && (
                        <div className="flex flex-col items-center mb-3 gap-y-1 max-[768px]:mb-0">
                            {/* Divider */}
                            <div className="divider before:bg-teal-900 after:bg-teal-900 text-gray-300 w-full">
                                Tech Stack
                            </div>

                            {/* Icon row */}
                            <div className="flex gap-x-4 -mt-2 max-[768px]:flex-wrap max-[768px]:justify-center max-[768px]:gap-y-2">
                                {tools.split(",").map((tool) => getIconElement(tool.trim()))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectEntries;
