import { Box, Typography, useTheme } from '@mui/material';

const Footer = () => {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        py: 0.5,
        mt: 6,
        textAlign: 'center',
        backgroundColor: 'rgba(28, 28, 28, 0.85)',
        backdropFilter: 'blur(10px)',
        boxShadow: theme.shadows[4],
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        color: 'rgba(255, 255, 255, 0.6)',
        userSelect: 'none',
        width: '100vw',
        minWidth: '100%',
        mx: 0,
        px: 0,
        margin: 0,
        padding: 0,
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '40px',
        lineHeight: '40px',
      }}
    >
      <Typography
        variant="caption" 
        sx={{ color: 'inherit', margin: 0, padding: 0, fontSize: '0.7rem' }} 
      >
        © 2025 upliance.ai - Powered by React 18, TypeScript, and MUI
      </Typography>
    </Box>
  );
};

export default Footer;