import React from 'react';
import { Typography, Box, Container, Grid, Paper, Avatar } from '@mui/material';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Eric Cao',
      role: 'Founder & Chief Investment Officer',
      avatar: 'EC',
      image: '/image/CZL.jpg',
      description: '"Vision shapes value, discipline delivers returns."',
      highlight: 'Driving the fund’s strategic vision and core investment decisions.'
    },
    {
      name: 'Sally Wei',
      role: 'Chief Executive Officer',
      avatar: 'AC',
      image: '/image/WMR.jpg',
      description: '"Leading not just with plans, but with purpose."',
      highlight: 'Leading business growth and team mission to shape the fund\'s future.'
    },
    {
      name: 'Zirui Zeng',
      role: 'Chief Operating Officer',
      avatar: 'SL',
      image: '/image/ZZR.jpg',
      description: '"Precision in process, excellence in execution."',
      highlight: 'Ensuring operational excellence and seamless fund management.'
    },
    {
      name: 'Junan Chen',
      role: 'Partner & Head of Strategy',
      avatar: 'JA',
      image: '/image/CJA.jpg',
      description: '"Where vision meets action, strategy creates edge."',
      highlight: 'Designing long-term strategies and optimizing capital allocation.'
    },
    {
      name: 'Charlie Li',
      role: 'Director of Client Relations',
      avatar: 'CX',
      image: '/image/LCX.jpg',
      description: '"Trust is our currency, partnership our portfolio."',
      highlight: 'Building trust and fostering long-term partnerships with investors.'
    },
    {
      name: 'Tianyang Yuan',
      role: 'Director of Research',
      avatar: 'LP',
      image: '/image/YTY.jpg',
      description: '"Data tells a story, insight writes the future."',
      highlight: 'Providing deep market insights and forward-looking analysis for informed decisions.'
    },
    {
      name: 'Ying Liang',
      role: 'Investment Director',
      avatar: 'LY',
      image: '/image/LY.jpg',
      description: '"See the unseen, invest in the inevitable."',
      highlight: 'Identifying high-potential opportunities and managing portfolio strategy.'
    },
    {
      name: 'Huan Yin',
      role: 'Chief Risk Officer',
      avatar: 'YH',
      image: '/image/YH.jpg',
      description: '"In uncertainty, we build certainty."',
      highlight: 'Safeguarding assets and building a resilient risk management framework.'
    },
    {
      name: 'Yuran Chen',
      role: 'Director of Marketing & Brand',
      avatar: 'YR',
      image: '/image/CYR.jpg',
      description: '"We don\'t sell a fund, we narrate a vision."',
      highlight: 'Shaping the fund\'s identity and communicating its unique investment philosophy.'
    },
    {
      name: 'Cathy Chen',
      role: 'Director of Legal & Compliance',
      avatar: 'CC',
      image: '/image/CLC.jpg',
      description: '"Integrity is the framework, compliance is the craft."',
      highlight: 'Ensuring robust compliance and guiding sustainable fund development.'
    },
    {
      name: 'Haotian Liang',
      role: 'Director of Finance & Fund Operations',
      avatar: 'HT',
      image: '/image/LHT.jpg',
      description: '"Every decimal matters, every process counts."',
      highlight: 'Managing financial precision and ensuring efficient fund operations.'
    },
    {
      name: 'Mukai Li',
      role: 'Director of Technology & Innovation',
      avatar: 'MK',
      image: '/image/LMK.jpg',
      description: '"We don\'t just adopt the future, we architect it."',
      highlight: 'Integrating cutting-edge technology to enhance investment capabilities.'
    }
  ];

  const fundDetails = [
    { label: 'Fund Ticker', value: 'MECMDAF' },
    { label: 'Fund Type', value: 'Active Multi-Asset Fund' },
    { label: 'Inception Date', value: 'December 10, 2025' },
    { label: 'Primary Exchange', value: 'Hong Kong Exchange (HKEX)' },
    { label: 'Investment Advisor', value: 'M Edge Capital LLC' },
    { label: 'Asset Classes', value: 'Equities • Bonds • Futures • Cryptocurrencies' },
    { label: 'Leverage Ratio', value: '1.0x – 1.1x (Conservative)' },
    { label: 'Primary Exposure', value: 'United States (77.4%) • China (18.4%) • Other (4.2%)' },
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 10 },
        bgcolor: '#0a0a0a',
        // 添加以下两行
          position: 'relative',
          zIndex: 1
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="flex-start">
          {/* Investment Team */}
          <Grid item xs={12} md={6}>
            <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '3rem' },
                  mb: 2,
                  fontWeight: 700,
                }}
              >
                Investment Team
              </Typography>
            </Box>

            {/* All Team Members - 4 Column Layout */}
            <Grid
              container
              spacing={3}
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gridTemplateRows: 'repeat(6, 1fr)'
              }}
            >
              {teamMembers.map((member, idx) => (
                <Grid item xs={12} sm={6} md={3} key={idx}>
                  <Paper
                    sx={{
                      p: { xs: 2, md: 3 },
                      bgcolor: '#111',
                      border: '1px solid #222',
                      borderRadius: 2,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: '#444',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: { xs: 60, md: 70 },
                        height: { xs: 60, md: 70 },
                        bgcolor: member.image ? 'transparent' : 'rgba(255,255,255,0.1)',
                        mb: 2,
                        fontSize: { xs: '1.5rem', md: '1.8rem' },
                        fontWeight: 600,
                        overflow: 'hidden',
                      }}
                    >
                      {member.image ? (
                        <Box
                          component="img"
                          src={member.image}
                          alt={member.name}
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '50%',
                          }}
                        />
                      ) : (
                        member.avatar
                      )}
                    </Avatar>

                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, fontSize: '1.1rem' }}>
                      {member.name}
                    </Typography>
                    <Typography sx={{ color: '#aaa', mb: 2, fontSize: '0.9rem' }}>
                      {member.role}
                    </Typography>

                    <Typography sx={{ color: '#ccc', mb: 2, lineHeight: 1.6, textAlign: 'center', fontSize: '0.85rem', flex: 1 }}>
                      {member.description}
                    </Typography>

                    <Box sx={{ width: '100%', mt: 'auto' }}>
                      <Box
                        sx={{
                          p: 1.5,
                          bgcolor: 'rgba(255,255,255,0.03)',
                          borderRadius: 1,
                          border: '1px solid #222',
                        }}
                      >
                        <Typography sx={{ fontSize: '0.8rem', color: '#aaa', textAlign: 'center', lineHeight: 1.4 }}>
                          {member.highlight}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Fund Details */}
          <Grid item xs={12} md={6}>
            <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '3rem' },
                  mb: 2,
                  fontWeight: 700,
                }}
              >
                Fund Details
              </Typography>
            </Box>

            <Paper
              sx={{
                p: { xs: 3, md: 4 },
                bgcolor: '#111',
                border: '1px solid #222',
                borderRadius: 2,
                height: '100%',
              }}
            >
              <Grid container spacing={2}>
                {fundDetails.map((detail, idx) => (
                  <Grid item xs={12} key={idx}>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        py: 2,
                        borderBottom: idx < fundDetails.length - 1 ? '1px solid #222' : 'none',
                        gap: 1,
                      }}
                    >
                      <Typography sx={{ color: '#aaa', minWidth: '150px' }}>
                        {detail.label}
                      </Typography>
                      <Typography sx={{ fontWeight: 500, textAlign: { xs: 'left', sm: 'right' }, flex: 1 }}>
                        {detail.value}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Additional Info */}
              <Box
                sx={{
                  mt: 4,
                  p: 3,
                  bgcolor: 'rgba(255,255,255,0.03)',
                  borderRadius: 1,
                  border: '1px solid #222',
                }}
              >
                <Typography sx={{ color: '#ccc', mb: 1, fontWeight: 600, textAlign: 'center' }}>
                  Portfolio Structure
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', color: '#888', textAlign: 'center' }}>
                  Smart Beta + Limit Up strategies • 10-15% target daily turnover •
                  ESG-compliant investment universe
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default TeamSection;