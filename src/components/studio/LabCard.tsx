"use client";
import TiltedCard from "@/components/reactbits/TiltedCard";

/**
 * A lab thumbnail on a React Bits TiltedCard: it leans toward the pointer with a soft glare,
 * like picking a print up off the table. Mouse/pen only (no gyroscope prompt on phones), still under reduced motion.
 */
export function LabThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <TiltedCard
      className="lab-tilt"
      imageSrc={src}
      altText={alt}
      containerWidth="100%"
      containerHeight="auto"
      imageWidth="100%"
      imageHeight="auto"
      showTooltip={false}
      rotateAmplitude={8}
      scaleOnHover={1.03}
      radius={14}
      perspective={900}
      glare={0.35}
      shadow={0.35}
      parallax={0.6}
      gyroscope={false}
      intro={false}
    />
  );
}
