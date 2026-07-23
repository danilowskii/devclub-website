export const ShapeDivider = () => {
  return (
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180 z-20">
      <svg
        className="relative block w-[calc(100%+1.3px)] h-[65px]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,7.23C0,65.52,268.63,112.77,600,112.77S1200,65.52,1200,7.23"
          
          stroke="currentColor"
          strokeWidth="3"
          className="text-zinc-900 fill-[#0a0a0a]"
        />
      </svg>
    </div>
  );
};