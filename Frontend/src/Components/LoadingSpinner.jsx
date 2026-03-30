import React from 'react';
import { BounceLoader } from 'react-spinners';

const LoadingSpinner = () => {
  return (
    <div 
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh'
      }}
    >
      <BounceLoader color="#2b3e34" size={60} />
    </div>
  );
};

export default LoadingSpinner;
