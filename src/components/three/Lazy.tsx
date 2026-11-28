"use client";

import dynamic from "next/dynamic";

/** WebGL only runs in the browser, and the 3D code loads after the page is interactive. */
export const LazyParticleMorph = dynamic(() => import("./ParticleMorph"), { ssr: false });
export const LazyDumbbell3D = dynamic(() => import("./Dumbbell3D"), { ssr: false });
