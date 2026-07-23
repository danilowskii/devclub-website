import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-color-background">
      <svg className="w-20 h-20" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <g fill="#1da24e" stroke="#22c55e" strokeWidth="15">
          <rect className="animate-rect1" width="30" height="30" x="125" y="45" />
          <rect className="animate-rect2" width="30" height="30" x="45" y="45" />
          <rect className="animate-rect3" width="30" height="30" x="45" y="125" />
        </g>
      </svg>
      <p className="mt-6 text-color-foreground text-text-body font-sans font-medium uppercase animate-pulse">
        Preparando o <span className='text-green-500 font-bold'>seu futuro...</span>
      </p>
    </div>
  );
};

export default Loader;

