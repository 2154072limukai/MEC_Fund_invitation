import React from 'react';
import { motion } from 'framer-motion';
import { Box, Container, Grid, Typography, Paper } from '@mui/material';

const StrategySection = () => {
  return (
    <Box sx={{ py: { xs: 6, sm: 8, md: 10 }, bgcolor: '#0a0a0a', height: '760px' }}>
      <Container maxWidth="lg" sx={{ textAlign: 'center' }}>

        {/* ===== SYSTEM OVERVIEW ===== */}
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography
            variant="h2"
            sx={{ fontWeight: 700, mb: 2, fontSize: '32px' }}
          >
            Dual-Engine Investment Strategy
          </Typography>
          <Typography sx={{ color: '#888', maxWidth: 820, mx: 'auto' }}>
            A structured quantitative investment system integrating macro regime positioning
            with high-frequency alpha extraction
          </Typography>
        </Box>

        {/* ===== DUAL ENGINE ===== */}
        <Grid container spacing={4} sx={{ mb: 10, display: 'grid' }}>
          {[
            {
              title: 'Smart Beta Strategy',
              desc: '"Systematically capturing proven market premiums through rules-based, transparent portfolio construction."',
            },
            {
              title: 'Limit-Up Strategy',
              desc: '"Capitalizing on short-term momentum anomalies in price-limited markets through precision timing and execution."',
            },
          ].map((engine, i) => (
            <Grid item xs={12} md={6} key={i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    bgcolor: '#111',
                    border: '1px solid #222',
                    borderRadius: 2,
                  }}
                >
                  <Typography sx={{ color: '#666', mb: 1 }}>
                    ENGINE {i + 1}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                    {engine.title}
                  </Typography>
                  <Typography sx={{ color: '#ccc', lineHeight: 1.6 }}>
                    {engine.desc}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>


      </Container>
    </Box>
  );
};

export default StrategySection;
