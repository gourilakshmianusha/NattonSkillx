import React from "react";

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {/* Logo container */}
      <div className="h-16 md:h-20 flex items-center">
        <img
          src="https://storage.googleapis.com/msgsndr/ZwJWPZRtrsdZexlj3VAr/media/695deeb2b75f6f76966c5de4.jpeg"
          alt="Natton SkillX Logo"
          loading="lazy"
          className="
            h-full
            w-auto
            object-contain   /* IMPORTANT: image fully visible */
            block
          "
        />
      </div>
    </div>
  );
};

export default Logo;
