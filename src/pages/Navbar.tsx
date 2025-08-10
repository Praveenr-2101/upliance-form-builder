
import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: 'rgba(28, 28, 28, 0.85)', 
  backdropFilter: 'blur(10px)',
  boxShadow: theme.shadows[4],
  borderBottom: `1px solid rgba(255, 255, 255, 0.1)`, 
}));

const Navbar: React.FC = () => {
  return (
    <StyledAppBar position="fixed">
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: '#00bfa5', mr: 1 }}>
            📋 upliance.ai
          </Typography>
          <Typography variant="subtitle1" color="rgba(255, 255, 255, 0.7)">
            Form Builder
          </Typography>
        </Box>
        <Box>
          <Button color="inherit" href="/" sx={{ color: '#00bfa5', '&:hover': { color: '#1de9b6' }, mr: 2 }}>
            Home
          </Button>
          <Button color="inherit" href="/create" sx={{ color: '#00bfa5', '&:hover': { color: '#1de9b6' }, mr: 2 }}>
            Create
          </Button>
          <Button color="inherit" href="/preview" sx={{ color: '#00bfa5', '&:hover': { color: '#1de9b6' }, mr: 2 }}>
            Preview
          </Button>
          <Button color="inherit" href="/myforms" sx={{ color: '#00bfa5', '&:hover': { color: '#1de9b6' } }}>
            My Forms
          </Button>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Navbar;
