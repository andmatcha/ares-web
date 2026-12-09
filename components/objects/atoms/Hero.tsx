"use client";

type Props = {
  title: string;
  imagePath: string;
  imagePosition?: string;
};

const Hero = ({ title, imagePath, imagePosition }: Props) => {
  return (
    <div className="relative w-full aspect-[4015/885] max-h-60 overflow-hidden">
      <img
        src={imagePath}
        alt={title}
        className={`w-full object-cover opacity-40 ${imagePosition ? "absolute inset-0 h-full" : "-top-40"}`}
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 md:px-40 flex items-center justify-center md:justify-start">
        <h2 className="text-xl md:text-6xl tracking-widest font-display">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default Hero;
