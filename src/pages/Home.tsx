import React, { useMemo } from 'react';
import {
  Typography,
  Box,
  Button,
  Paper,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlowingGridBackground from '../components/backgrounds/GlowingGridBackground';

const HeroPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  textAlign: 'center',
  background: 'rgba(28, 28, 28, 0.85)',
  backdropFilter: 'blur(18px)',
  borderRadius: (Number(theme.shape.borderRadius) || 0) * 2,
  boxShadow: '0 8px 24px rgba(0,0,0,0.4), 0 0 16px rgba(255, 255, 255, 0.05) inset',
  color: '#f0f0f0',
}));

const FeaturePaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  textAlign: 'center',
  background: 'rgba(35, 35, 35, 0.95)',
  borderRadius: (Number(theme.shape.borderRadius) || 0) * 2,
  boxShadow: '0 12px 28px rgba(0,0,0,0.45), 0 0 12px rgba(0,0,0,0.1) inset',
  color: '#e0e0e0',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 32px rgba(0,0,0,0.5), 0 0 16px rgba(0,0,0,0.2) inset',
  },
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  fontWeight: 700,
  paddingLeft: theme.spacing(5),
  paddingRight: theme.spacing(5),
  borderRadius: 3,
  boxShadow: '0 6px 15px rgba(0, 150, 136, 0.5)',
  background: 'linear-gradient(45deg, #00bfa5 30%, #1de9b6 90%)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #1de9b6 30%, #00bfa5 90%)',
    boxShadow: '0 8px 22px rgba(0, 230, 180, 0.7)',
  },
}));

const Home: React.FC = () => {
  

  const formsCount = useMemo(() => {
    try {
      const storedForms = JSON.parse(localStorage.getItem('dynamic_forms') || '[]');
      return Array.isArray(storedForms) ? storedForms.length : 0;
    } catch {
      return 0;
    }
  }, []);

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const bounceVariants = {
    hidden: { y: 0 },
    visible: {
      y: [0, -10, 0],
      transition: { duration: 2, repeat: Infinity, repeatType: 'loop' as const },
    },
  };

  return (
    <>
      <GlowingGridBackground />
      <Box
        sx={{
          pt: '80px',
          px: { xs: 2, sm: 4, md: 6 },
          color: 'white',
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
        }}
      >
        <motion.div initial="hidden" animate="visible" variants={fadeInVariants}>
          <HeroPaper>
            <Typography
              variant="h3"
              component="h1"
              align="center"
              fontWeight={800}
              mb={{ xs: 3, sm: 5 }}
              letterSpacing={1.4}
              sx={{
                color: '#ffffff',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.75)',
              }}
            >
              Discover Dynamic Forms
            </Typography>
            <Typography
              variant="h6"
              align="center"
              sx={{ color: 'rgba(255, 255, 255, 0.85)', mb: { xs: 4, sm: 6 } }}
            >
              Explore upliance.ai's Form Builder to craft intelligent, validated forms with advanced features.
            </Typography>
            <Typography
              variant="body2"
              align="center"
              sx={{ color: 'rgba(255, 255, 255, 0.6)', mb: { xs: 4, sm: 6 } }}
            >
              You've crafted{' '}
              <span style={{ fontWeight: 'bold' }}>
                {formsCount} form{formsCount !== 1 ? 's' : ''}
              </span>{' '}
              today!
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
              <motion.div initial="hidden" animate="visible" variants={bounceVariants}>
                <AnimatedButton variant="contained" href="/myforms" size="large">
                  📋 View My Forms
                </AnimatedButton>
              </motion.div>
            </Box>
          </HeroPaper>
        </motion.div>

        <Box sx={{ mt: 6 }}>
          <Typography
            variant="h4"
            align="center"
            fontWeight={700}
            mb={{ xs: 4, sm: 6 }}
            letterSpacing={0.5}
            color="#00bfa5"
          >
            Key Features
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 5,
            }}
          >
            {[
              {
                title: '✨ Flexible Fields',
                color: '#2563eb',
                desc: 'Design forms with text, numbers, dates, and more—tailored to your needs.',
              },
              {
                title: '✅ Smart Validation',
                color: '#10b981',
                desc: 'Enforce rules like email formats and length constraints effortlessly.',
              },
              {
                title: '⚡ Auto-Calculated Fields',
                color: '#8b5cf6',
                desc: 'Compute values dynamically based on user input in real-time.',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                animate="visible"
                variants={fadeInVariants}
                transition={{ delay: 0.2 + i * 0.2 }}
                style={{
                  flex: '1 1 300px',
                  maxWidth: '350px',
                }}
              >
                <FeaturePaper>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    mb={2}
                    letterSpacing={0.5}
                    color={feature.color}
                  >
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.7)">
                    {feature.desc}
                  </Typography>
                </FeaturePaper>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Home;
