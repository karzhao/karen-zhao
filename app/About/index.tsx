'use client'
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function About() {
    const bioRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bio = bioRef.current;
        if (!bio) return;

        // Let a tall bio scroll to its last line before it sticks.
        const observer = new ResizeObserver(([entry]) => {
            bio.style.setProperty('--bio-height', `${entry.borderBoxSize[0].blockSize}px`);
        });
        observer.observe(bio, { box: 'border-box' });
        return () => observer.disconnect();
    }, []);

    const pictures_of_me = [
       { src: "/karen-icecream-shop.jpg", width: 1076, height: 1434, alt: "picture of me at a local ice cream shop" },
       { src: "/karen.jpeg", width: 914, height: 1200, alt: "picture of me on a cruise" },
         { src: "/karen-running-fall.jpg", width: 695, height: 1183, alt: "picture of me running in the fall" },
         { src: "/karen-yosemite.jpg", width: 3024, height: 4032, alt: "picture of me at Yosemite" },   
    ];
    const school = { src: "/stony-brook-university.jpg", width: 1600, height: 1066, alt: "Stony Brook University" };
    
    return (
        <section id="about" className="relative min-h-[200vh] max-[768px]:min-h-[auto]">
            <div ref={bioRef} className="sticky top-0 z-0 h-screen flex flex-col items-center
                   justify-center bg-teal-900 space-y-10 max-[768px]:h-auto max-[768px]:min-h-svh
                   max-[768px]:top-[calc(100svh_-_var(--bio-height,100svh))] max-[768px]:pt-14 max-[768px]:pb-4">
                 <h1 className="font-bold text-gray-300 text-4xl flex justify-center">
                    About
                </h1>
                <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl px-6">
                    <Image
                        src="/my-face.png"
                        width={500}
                        height={500}
                        priority
                        alt="picture of me"
                        className="border-4 rounded-md w-[55vw] max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
                />

                <ul className="text-gray-300 [font-size:clamp(1rem,2.2vw,1.6rem)] leading-relaxed">
                    <li><strong>Name:</strong> Karen Zhao</li>
                    <li><strong>Location:</strong> Queens, NY</li>
                    <li><strong>College:</strong> Stony Brook University</li>
                    <li><strong>Expected Graduation:</strong> May 2028</li>
                    <li className="mt-4">In my free time I like to:</li>
                    <ul className="ml-6 list-disc">
                        <li>Go on runs ⛅⛰️🌲🌼</li>
                        <li>Read 📖</li>
                        <li>Program 💻</li>
                    </ul>
                </ul>
                </div>
            </div>

            <div className="relative z-0 h-screen w-full grid grid-rows-2 bg-teal-900
                            max-[768px]:h-auto max-[768px]:grid-rows-[auto_50svh]">
                <div className="grid grid-cols-4 h-full gap-0 max-[768px]:grid-cols-2 max-[768px]:h-auto">
                    {pictures_of_me.map(({ src, alt, width, height }) => (
                        <Image
                        key={src}
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover max-[768px]:w-full max-[768px]:h-auto max-[768px]:aspect-square"
                        />
                    ))}
                </div>

                <div className="relative h-full">
                <Image
                    src={school.src}
                    alt={school.alt}
                    fill
                    /* “fill” lets Next/Image stretch to the div; object-cover keeps aspect */
                    sizes="100vw"
                    className="object-cover"
                />
                </div>
            </div>
        </section>

    )
}
