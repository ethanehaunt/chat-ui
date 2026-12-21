import React from 'react';

interface SendIconProps {
  className?: string;
}

/** Blue filled paper-plane arrow. No container, no border. */
export const SendIcon: React.FC<SendIconProps> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width={22}
    height={22}
    fill="#3b82f6"
    className={className}
    aria-hidden="true"
  >
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);
