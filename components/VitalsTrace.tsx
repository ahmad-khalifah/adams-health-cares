export function VitalsTrace({ className = "" }: { className?: string }) {
    return (
      <svg
        viewBox="0 0 380 60"
        className={`text-brand-emerald ${className}`}
        fill="none"
        aria-hidden="true"
      >
        <style>
          {`
            .ecg-line {
              stroke-dasharray: 450;
              stroke-dashoffset: 450;
              animation: dash 2.5s ease-in-out infinite;
            }
            .ecg-glow {
              opacity: 0.15;
            }
            @keyframes dash {
              0% { stroke-dashoffset: 450; opacity: 0; }
              10% { opacity: 1; }
              60% { stroke-dashoffset: 0; }
              90% { opacity: 1; }
              100% { stroke-dashoffset: 0; opacity: 0; }
            }
          `}
        </style>
        
        {/* Background Glow */}
        <path
          d="M0,30 L110,30 L130,10 L150,50 L170,30 L380,30"
          className="stroke-current ecg-glow"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Animated Trace Line */}
        <path
          d="M0,30 L110,30 L130,10 L150,50 L170,30 L380,30"
          className="stroke-current ecg-line"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Static peak indicator */}
        <circle 
          cx="130" 
          cy="10" 
          r="3" 
          className="fill-current" 
        />
      </svg>
    );
  }