import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Box, Container } from '@mui/material';
import StatsCard from './StatsCard';

const HeroSection = () => {
  const stats = [
    {
      value: '38.54%',
      label: 'Total Return Since Inception',
      comparison: 'Much Better Than Market',
    },
    {
      value: '5.11',
      label: 'Sharpe Ratio',
      comparison: 'Risk-Adjusted Returns',
    },
    {
      value: '-9.58%',
      label: 'Maximum Drawdown',
      comparison: 'Exceptional Risk Control',
    },
    {
      value: '68.29%',
      label: 'Win Rate',
      comparison: 'Decision Accuracy',
    },
  ];

  return (
    <Box
      sx={{
          minHeight: '100svh',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          pt: { xs: 8, sm: 6, md: 4 }, // 移动端增加顶部 padding，为信封边缘效果留出空间
          pb: { xs: 4, sm: 4, md: 4 },
          px: { xs: 2, sm: 3, md: 4 },
          boxSizing: 'border-box',
          background: `
            linear-gradient(135deg, #000000 0%, #1a1a1a 100%),
            repeating-linear-gradient(
              0deg,
              rgba(255,255,255,0.03),
              rgba(255,255,255,0.03) 1px,
              transparent 1px,
              transparent 40px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(255,255,255,0.03),
              rgba(255,255,255,0.03) 1px,
              transparent 1px,
              transparent 40px
            )
          `,
        }}
    >
      <Container maxWidth={false} sx={{ 
        maxWidth: 1400,
        px: { xs: 2, sm: 3, md: 4 },
        width: '100%',
      }}>
        {/* 统一中轴容器 */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            width: '100%',
            mt: { xs: 2, sm: 0, md: 0 }, // 移动端额外增加顶部间距
          }}
        >
          {/* 主标题区域 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ width: '100%' }}
          >
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: '2rem', sm: '2.5rem', md: '4rem', lg: '5rem' },
                fontWeight: 900, 
                letterSpacing: { xs: '-0.01em', md: '-0.02em' },
                lineHeight: { xs: 1.2, md: 1.1 },
                mb: { xs: 2, md: 3 },
                mt: { xs: 1, md: 0 }, // 移动端增加顶部间距
                px: { xs: 1, sm: 2 },
                background: 'linear-gradient(90deg, #fff 0%, #888 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                wordBreak: 'break-word',
              }}
            >
              MACRO-DRIVEN ALPHA FUND
            </Typography>

            <Typography
              component="p"
              sx={{
                fontSize: { xs: '1rem', sm: '1.2rem', md: '1.8rem' },
                fontWeight: 300,
                color: 'rgba(255,255,255,0.65)',
                mb: { xs: 4, md: 6 },
                maxWidth: 1200,
                lineHeight: { xs: 1.5, md: 1.6 },
                px: { xs: 1, sm: 2 },
              }}
            >
              Data-driven macro strategies combined with short-term pricing anomaly
              capture in A-shares
            </Typography>
          </motion.div>

          {/* 数据卡片区域 */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 3,
              mt: { xs: 4, md: 6 },
              width: '100%',
            }}
          >
            {stats.map((stat, index) => (
              <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  style={{ width: 280 }}
                >
                <StatsCard {...stat} />
              </motion.div>
            ))}
          </Box>

          {/* 邀请语 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <Box
              sx={{
                mt: { xs: 6, md: 10 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                maxWidth: 720,
                mx: 'auto',
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '1rem', md: '1.3rem' },
                  color: '#ccc',
                  borderTop: '1px solid #333',
                  borderBottom: '1px solid #333',
                  py: 3,
                  fontStyle: 'italic',
                  lineHeight: 1.8,
                }}
              >
                "We invite you to explore this quantitative fund that combines macro insights with precise micro-execution, delivering exceptional risk-adjusted returns through our dual-engine investment approach."
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mt: 4,
                  gap: 2,
                }}
              >
                <Box sx={{ width: 40, height: '1px', bgcolor: '#333' }} />
                <Typography
                  sx={{
                    color: '#666',
                    fontSize: '0.85rem',
                    letterSpacing: '0.12em',
                  }}
                >
                  EXCLUSIVE INVITATION
                </Typography>
                <Box sx={{ width: 40, height: '1px', bgcolor: '#333' }} />
              </Box>
            </Box>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
