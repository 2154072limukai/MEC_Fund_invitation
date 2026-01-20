import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

const StatsCard = ({ value, label, comparison }) => {
  return (
    <Paper
      sx={{
        p: 3,
        bgcolor: 'rgba(255,255,255,0.05)',
        border: '1px solid #333',
        borderRadius: 2,
        height: '100%',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          borderColor: '#555',
          bgcolor: 'rgba(255,255,255,0.08)',
        },
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: '2rem', md: '2.5rem' },
          fontWeight: 800,
          mb: 1,
          background: 'linear-gradient(90deg, #fff 0%, #ccc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {value}
      </Typography>
      <Typography sx={{ fontSize: '1.1rem', mb: 1, color: '#ccc' }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: '0.9rem', color: '#666' }}>
        {comparison}
      </Typography>
    </Paper>
  );
};

export default StatsCard;