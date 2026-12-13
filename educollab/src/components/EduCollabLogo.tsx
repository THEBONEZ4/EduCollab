import React from 'react';

interface EduCollabLogoProps {
  size?: 'sm' | 'md';
  showTagline?: boolean;
  darkText?: boolean;
  onClick?: () => void;
}

export const EduCollabLogo: React.FC<EduCollabLogoProps> = ({
  size = 'md',
  showTagline = true,
  darkText = false,
  onClick,
}) => {
  const iconSize = size === 'sm' ? 28 : 42;

  const content = (
    <div className="flex items-center gap-3 text-left">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <path
          d="M10.5 0H31.5C37.2951 0 42 4.70489 42 10.5V31.5C42 37.2951 37.2951 42 31.5 42H10.5C4.70489 42 0 37.2951 0 31.5V10.5C0 4.70489 4.70489 0 10.5 0Z"
          fill="#102D50"
        />
        <path
          d="M13.5 15L21 10.5L28.5 15"
          strokeWidth="1.875"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#06B6D4"
        />
        <path
          d="M13.5 15V27L21 31.5L28.5 27V15"
          strokeWidth="1.875"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#2563EB"
        />
        <path
          d="M21 10.5V11.2M21 31.5V30.8M21 13.3V14.7M21 16.8V18.2M21 20.3V21.7M21 23.8V25.2M21 27.3V28.7"
          strokeWidth="1.65"
          strokeLinecap="round"
          stroke="#38BDF8"
        />
        <path
          d="M10.5 17.25C10.5 17.25 15.75 18.75 18.75 21.75V29.25C15.75 26.25 10.5 24.75 10.5 24.75V17.25Z"
          fill="#2563EB"
        />
        <path
          d="M31.5 17.25C31.5 17.25 26.25 18.75 23.25 21.75V29.25C26.25 26.25 31.5 24.75 31.5 24.75V17.25Z"
          fill="#06B6D4"
        />
        <path
          d="M18 10.5C18 12.1557 19.3443 13.5 21 13.5C22.6557 13.5 24 12.1557 24 10.5C24 8.84425 22.6557 7.5 21 7.5C19.3443 7.5 18 8.84425 18 10.5Z"
          fill="#06B6D4"
          strokeWidth="1.125"
          stroke="#102D50"
        />
        <path
          d="M10.875 15C10.875 16.4488 12.0512 17.625 13.5 17.625C14.9488 17.625 16.125 16.4488 16.125 15C16.125 13.5512 14.9488 12.375 13.5 12.375C12.0512 12.375 10.875 13.5512 10.875 15Z"
          fill="white"
        />
        <path
          d="M25.875 15C25.875 16.4488 27.0512 17.625 28.5 17.625C29.9488 17.625 31.125 16.4488 31.125 15C31.125 13.5512 29.9488 12.375 28.5 12.375C27.0512 12.375 25.875 13.5512 25.875 15Z"
          fill="white"
        />
        <path
          d="M18.375 31.5C18.375 32.9488 19.5512 34.125 21 34.125C22.4488 34.125 23.625 32.9488 23.625 31.5C23.625 30.0512 22.4488 28.875 21 28.875C19.5512 28.875 18.375 30.0512 18.375 31.5Z"
          fill="#38BDF8"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div
          className={`font-display font-semibold tracking-tight whitespace-nowrap ${
            size === 'sm' ? 'text-[16px] leading-[22px]' : 'text-[20px] leading-[26px]'
          }`}
        >
          <span className={darkText ? 'text-white' : 'text-[#102D50]'}>Edu</span>
          <span className={darkText ? 'text-[#4CD7F6]' : 'text-[#004AC6]'}>Collab</span>
        </div>
        {showTagline && (
          <span
            className={`text-[10px] font-medium leading-[14px] whitespace-nowrap ${
              darkText ? 'text-[#CBD5E1]' : 'text-[#475569]'
            }`}
          >
            Learn Together. Create Together.
          </span>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004AC6] rounded-lg"
      >
        {content}
      </button>
    );
  }

  return content;
};
