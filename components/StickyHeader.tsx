
import React from 'react';

interface StickyHeaderProps {
  title: string;
  bgColor?: string;
  textColor?: string;
}

const StickyHeader: React.FC<StickyHeaderProps> = ({ 
  title, 
  bgColor = "bg-[#1076A8]", 
  textColor = "text-white" 
}) => {
  return (
    <div className={`sticky top-[100px] ${bgColor} w-full py-4 px-6 lg:px-[8vw] z-[235] shadow-lg transition-all duration-500 border-b border-white/10`}>
      <div className="container mx-auto max-w-[1800px] flex items-center">
        <span className={`${textColor} text-xl font-bold tracking-tight`}>
          {title}
        </span>
      </div>
    </div>
  );
};

export default StickyHeader;
