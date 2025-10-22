
import React from 'react';

const LeafIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.75c4.834 0 8.75-3.916 8.75-8.75S16.834 4.25 12 4.25 3.25 8.166 3.25 13c0 4.834 3.916 8.75 8.75 8.75zM12 4.25C6.46 4.25 2 8.166 2 13a10 10 0 0010 10v-5a5 5 0 015-5h-5z" />
  </svg>
);

export default LeafIcon;
