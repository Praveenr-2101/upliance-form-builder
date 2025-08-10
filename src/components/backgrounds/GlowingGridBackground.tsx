import React from 'react';
import { Box } from '@mui/material';

const GlowingGridBackground: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        background: 'linear-gradient(135deg, #0f0f0f, #1a1a1a)',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '200%',
          height: '200%',
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              rgba(0, 255, 255, 0.08) 0px,
              rgba(0, 255, 255, 0.08) 2px,
              transparent 2px,
              transparent 40px
            ),
            repeating-linear-gradient(
              -45deg,
              rgba(255, 165, 0, 0.06) 0px,
              rgba(255, 165, 0, 0.06) 2px,
              transparent 2px,
              transparent 40px
            )
          `,
          animation: 'gridShift 120s linear infinite',
          opacity: 0.4,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at center, rgba(0,255,255,0.05), transparent 70%)',
          zIndex: 1,
        },
        '@keyframes gridShift': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(-50%, -50%)' },
        },
      }}
    />
  );
};

export default GlowingGridBackground;
