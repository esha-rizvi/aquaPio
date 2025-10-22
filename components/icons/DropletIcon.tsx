
import React from 'react';

const DropletIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-5.183 0-9.375 4.192-9.375 9.375 0 3.328 1.733 6.22 4.305 7.913a1.5 1.5 0 001.82-.498C9.5 17.806 10.5 17 12 17s2.5.806 3.46.944a1.5 1.5 0 001.82.498c2.572-1.693 4.305-4.585 4.305-7.913C21.375 6.442 17.183 2.25 12 2.25z" />
  </svg>
);

export default DropletIcon;
