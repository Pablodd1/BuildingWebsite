'use client';

/**
 * Custom architectural drafting glyphs for Building Innovation & Building AI.
 * Thin-stroke 1.35px geometric linework in architectural navy (#142d3d) and brushed copper (#d68a50).
 */

export function IconContainerFrame({ index, dark = false, children }) {
  return (
    <div
      className={`relative w-12 h-12 flex items-center justify-center border transition-colors ${
        dark
          ? 'border-white/20 bg-white/[0.04]'
          : 'border-[#142d3d]/15 bg-[#faf8f4] group-hover:border-[#d68a50]/60'
      }`}
      style={{ borderRadius: '4px 14px 4px 14px' }}
    >
      {/* Subtle architectural corner crosshair */}
      <span
        aria-hidden="true"
        className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t-2 border-l-2 border-[#d68a50]"
      />
      {children}
      {index !== undefined && (
        <span
          aria-hidden="true"
          className={`absolute -bottom-2 -right-2 px-1.5 py-0.5 text-[9px] font-mono font-bold tracking-wider rounded ${
            dark
              ? 'bg-[#142d3d] text-[#e7a570] border border-white/15'
              : 'bg-[#142d3d] text-white'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
    </div>
  );
}

const svgBase = {
  viewBox: '0 0 28 28',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  className: 'w-6 h-6',
  'aria-hidden': 'true',
};

export function IconPioneerCompass() {
  return (
    <svg {...svgBase}>
      <circle cx="14" cy="14" r="10.5" stroke="#142d3d" strokeWidth="1.25" strokeDasharray="2 2.5" />
      <path d="M14 4.5L16.4 11.6L23.5 14L16.4 16.4L14 23.5L11.6 16.4L4.5 14L11.6 11.6L14 4.5Z" stroke="#d68a50" strokeWidth="1.35" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="1.6" fill="#142d3d" />
    </svg>
  );
}

export function IconOriginAuditSeal() {
  return (
    <svg {...svgBase}>
      <path d="M14 3.5L22.5 8.2V15.4C22.5 20.1 18.8 23.2 14 24.8C9.2 23.2 5.5 20.1 5.5 15.4V8.2L14 3.5Z" stroke="#142d3d" strokeWidth="1.25" />
      <circle cx="14" cy="13.8" r="4.5" stroke="#d68a50" strokeWidth="1.35" />
      <path d="M12.2 13.8L13.5 15.1L16.1 12.3" stroke="#142d3d" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconArchitecturalSlab() {
  return (
    <svg {...svgBase}>
      <path d="M4.5 9.5L14 4.5L23.5 9.5L14 14.5L4.5 9.5Z" stroke="#d68a50" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M4.5 14.2L14 19.2L23.5 14.2" stroke="#142d3d" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 18.8L14 23.8L23.5 18.8" stroke="#142d3d" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBuildingAINeural() {
  return (
    <svg {...svgBase}>
      <rect x="6" y="6" width="16" height="16" rx="2.5" stroke="#142d3d" strokeWidth="1.25" />
      <path d="M10.5 17.5L14 9.5L17.5 17.5" stroke="#d68a50" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.6 15.1H16.4" stroke="#d68a50" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="6" cy="14" r="1.2" fill="#d68a50" />
      <circle cx="22" cy="14" r="1.2" fill="#d68a50" />
      <circle cx="14" cy="6" r="1.2" fill="#142d3d" />
    </svg>
  );
}

export function IconOrbital247() {
  return (
    <svg {...svgBase}>
      <path d="M22.8 11.2A9.5 9.5 0 1 0 21.5 19.5" stroke="#142d3d" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M14 8.5V14L17.8 16.2" stroke="#d68a50" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22.4" cy="15.5" r="1.6" fill="#d68a50" />
    </svg>
  );
}

export function IconAdvisorDrafting() {
  return (
    <svg {...svgBase}>
      <circle cx="11.5" cy="9.5" r="3.6" stroke="#142d3d" strokeWidth="1.3" />
      <path d="M4.8 22.5C4.8 18.7 7.8 16 11.5 16C13.6 16 15.4 16.8 16.6 18.2" stroke="#142d3d" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M17.5 7.5H23.5M20.5 4.5V10.5" stroke="#d68a50" strokeWidth="1.35" strokeLinecap="round" />
      <rect x="17" y="14" width="6.5" height="8" rx="1.2" stroke="#d68a50" strokeWidth="1.25" />
    </svg>
  );
}

export function IconDurabilityArch() {
  return (
    <svg {...svgBase}>
      <path d="M6.5 23V11.5C6.5 7.3 9.9 4 14 4C18.1 4 21.5 7.3 21.5 11.5V23" stroke="#142d3d" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10.5 23V12C10.5 10 12.1 8.4 14 8.4C15.9 8.4 17.5 10 17.5 12V23" stroke="#d68a50" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M4 23H24" stroke="#142d3d" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconHydroBarrier() {
  return (
    <svg {...svgBase}>
      <path d="M14 4.2C14 4.2 7.5 11.6 7.5 16.5C7.5 20.1 10.4 23 14 23C17.6 23 20.5 20.1 20.5 16.5C20.5 11.6 14 4.2 14 4.2Z" stroke="#142d3d" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M11 16.6C11 18.5 12.4 19.8 14.3 19.8" stroke="#d68a50" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M4.5 12H8M20 12H23.5" stroke="#d68a50" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="1.5 2" />
    </svg>
  );
}

export function IconZeroMaintDiamond() {
  return (
    <svg {...svgBase}>
      <path d="M14 4L23.5 14L14 24L4.5 14L14 4Z" stroke="#142d3d" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M14 8.5L19.5 14L14 19.5L8.5 14L14 8.5Z" stroke="#d68a50" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="1.4" fill="#142d3d" />
    </svg>
  );
}

export function IconThermalFlameGuard() {
  return (
    <svg {...svgBase}>
      <path d="M6 22.5V8.5L14 4.5L22 8.5V22.5" stroke="#142d3d" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 10.5C14 10.5 17.5 13.8 17.5 16.5C17.5 18.5 15.9 20 14 20C12.1 20 10.5 18.5 10.5 16.5C10.5 13.8 14 10.5 14 10.5Z" stroke="#d68a50" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M4 22.5H24" stroke="#142d3d" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconEcoCycleHex() {
  return (
    <svg {...svgBase}>
      <path d="M14 4.2L22.2 9V18.6L14 23.4L5.8 18.6V9L14 4.2Z" stroke="#142d3d" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M10.5 12.2C11.4 10.4 13.5 9.6 15.4 10.3C17.3 11 18.2 13.1 17.5 15" stroke="#d68a50" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M17 17.2C15.5 18.4 13.2 18.5 11.7 17.2C10.6 16.2 10.2 14.8 10.5 13.5" stroke="#d68a50" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function IconClickLockJoint() {
  return (
    <svg {...svgBase}>
      <path d="M4.5 9H13.5V12.5H16.5V9H23.5" stroke="#142d3d" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 19H11.5V15.5H14.5V19H23.5" stroke="#d68a50" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 4.5V7.5M14 20.5V23.5" stroke="#142d3d" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="1.5 1.5" />
    </svg>
  );
}

export function IconAssistantWave() {
  return (
    <svg {...svgBase}>
      <rect x="4.5" y="5.5" width="19" height="14.5" rx="3.5" stroke="#142d3d" strokeWidth="1.3" />
      <path d="M9.5 20L7.5 23.5L13 20" stroke="#142d3d" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M9.5 12.8V12.8M14 10V15.5M18.5 11.5V14M9.5 11.5V14" stroke="#d68a50" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconMobileViewport() {
  return (
    <svg {...svgBase}>
      <rect x="7.5" y="4" width="13" height="20" rx="2.5" stroke="#142d3d" strokeWidth="1.3" />
      <path d="M11.5 9.5H16.5M11 18.5H17" stroke="#d68a50" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10.5 12.5L13.5 15L17.5 11.5" stroke="#d68a50" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconCustomBlueprint() {
  return (
    <svg {...svgBase}>
      <rect x="4.5" y="5.5" width="19" height="17" rx="2" stroke="#142d3d" strokeWidth="1.25" />
      <path d="M4.5 11H23.5M12 11V22.5" stroke="#142d3d" strokeWidth="1.2" strokeDasharray="2 2" />
      <circle cx="17.8" cy="16.8" r="2.6" stroke="#d68a50" strokeWidth="1.35" />
    </svg>
  );
}

export function IconGrowthVector() {
  return (
    <svg {...svgBase}>
      <path d="M5 21.5L11 15.5L15.2 18.2L22.5 8.5" stroke="#d68a50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 8.5H22.5V13" stroke="#d68a50" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 23H23.5" stroke="#142d3d" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

export function IconAnalyticsMonolith() {
  return (
    <svg {...svgBase}>
      <rect x="5.5" y="14.5" width="4" height="8" rx="1" stroke="#142d3d" strokeWidth="1.3" />
      <rect x="12" y="10" width="4" height="12.5" rx="1" stroke="#d68a50" strokeWidth="1.35" />
      <rect x="18.5" y="5.5" width="4" height="17" rx="1" stroke="#142d3d" strokeWidth="1.3" />
    </svg>
  );
}

export function IconConfidenceAperture() {
  return (
    <svg {...svgBase}>
      <circle cx="14" cy="14" r="9.5" stroke="#142d3d" strokeWidth="1.25" />
      <path d="M8.5 14C10.5 10.5 17.5 10.5 19.5 14C17.5 17.5 10.5 17.5 8.5 14Z" stroke="#d68a50" strokeWidth="1.35" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="1.8" fill="#142d3d" />
    </svg>
  );
}

export const WHY_US_ICONS = [
  IconPioneerCompass,
  IconOriginAuditSeal,
  IconArchitecturalSlab,
  IconBuildingAINeural,
  IconOrbital247,
  IconAdvisorDrafting,
];

export const FEATURE_EMBLEMS = [
  IconDurabilityArch,
  IconHydroBarrier,
  IconZeroMaintDiamond,
  IconThermalFlameGuard,
  IconEcoCycleHex,
  IconClickLockJoint,
];

export const TECH_SERVICE_EMBLEMS = [
  IconAssistantWave,
  IconMobileViewport,
  IconCustomBlueprint,
];

export const TECH_BENEFIT_EMBLEMS = [
  IconOrbital247,
  IconGrowthVector,
  IconClickLockJoint,
  IconConfidenceAperture,
  IconAnalyticsMonolith,
];
