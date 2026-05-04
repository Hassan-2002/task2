interface CheckIconProps {
  className?: string;
  strokeWidth?: number;
}

function CheckIcon({ className = "w-5 h-5 text-blue-500", strokeWidth = 1.5 }: CheckIconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={strokeWidth} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export default CheckIcon;
