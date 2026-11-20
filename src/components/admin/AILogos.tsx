// ============================================================================
// MYTECH ACADEMY — OFFICIAL AI BRAND LOGOS (VECTOR SVGS)
// Clean, scalable, high-fidelity provider marks
// ============================================================================

import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const GeminiLogo: React.FC<LogoProps> = ({ className = 'w-6 h-6', size }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <path
      d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
      fill="url(#gemini_grad)"
    />
    <defs>
      <linearGradient id="gemini_grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1BA1E3" />
        <stop offset="0.5" stopColor="#5B76F7" />
        <stop offset="1" stopColor="#9B51E0" />
      </linearGradient>
    </defs>
  </svg>
);

export const ClaudeLogo: React.FC<LogoProps> = ({ className = 'w-6 h-6', size }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <path
      d="M13.8 2.5C13.2 2 12.3 2 11.7 2.5L3.8 9.2C3.3 9.6 3 10.2 3 10.9V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V10.9C21 10.2 20.7 9.6 20.2 9.2L13.8 2.5Z"
      fill="#D97706"
      opacity="0.15"
    />
    <path
      d="M12 4L4 11V19C4 19.6 4.4 20 5 20H19C19.6 20 20 19.6 20 19V11L12 4Z"
      stroke="#D97706"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="13" r="3" fill="#D97706" />
  </svg>
);

export const OpenAILogo: React.FC<LogoProps> = ({ className = 'w-6 h-6', size }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.6669zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.6606v.0038zm-12.641-4.0163a4.4944 4.4944 0 0 1 4.3905 0l-.142.0805-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V9.378a4.5045 4.5045 0 0 1 2.9805-4.6669zM12 10.4284l2.8427 1.6417v3.2835L12 16.9953l-2.8427-1.6417v-3.2835L12 10.4284z" />
  </svg>
);

export const AILogoRenderer: React.FC<{
  type: 'gemini' | 'claude' | 'openai' | 'deepseek';
  className?: string;
  size?: number;
}> = ({ type, className = 'w-6 h-6', size }) => {
  switch (type) {
    case 'gemini':
      return <GeminiLogo className={className} size={size} />;
    case 'claude':
      return <ClaudeLogo className={className} size={size} />;
    case 'openai':
      return <OpenAILogo className={className} size={size} />;
    default:
      return <GeminiLogo className={className} size={size} />;
  }
};
