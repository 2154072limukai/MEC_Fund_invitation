import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, 
} from 'recharts';
import { Typography, Box, Container, Grid, Paper, useTheme, useMediaQuery } from '@mui/material';

const PerformanceSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // Performance data
  const performanceData = [
    { date: '12/10', fund: 1000082.190      , benchmark: 1000000, spy: 1000000 },
    { date: '12/11', fund: 1039004.809      , benchmark: 997700, spy: 1006700 },
    { date: '12/12', fund: 1037970.704      , benchmark: 990716.1, spy: 1008814.07 },
    //{ date: '12/13', fund: 1038061.391      , benchmark: 994778.036, spy: 998019.7595 },
    //{ date: '12/14', fund: 1038356.848      , benchmark: 994778.036, spy: 998019.7595 },
    { date: '12/15', fund: 1035117.163      , benchmark: 994778.036, spy: 998019.7595 },
    { date: '12/16', fund: 1037103.415      , benchmark: 989306.7568, spy: 996422.9278 },
    { date: '12/17', fund: 1058513.522      , benchmark: 978325.4518, spy: 994031.5128 },
    { date: '12/18', fund: 1088646.131      , benchmark: 989967.5247, spy: 982500.7473 },
    { date: '12/19', fund: 1143241.815      , benchmark: 991551.4727, spy: 990262.5032 },
    //{ date: '12/20', fund: 1143134.762      , benchmark: 995121.058, spy: 998976.8132 },
    //{ date: '12/21', fund: 1161167.827      , benchmark: 995121.058, spy: 998976.8132 },
    { date: '12/22', fund: 1340258.799      , benchmark: 995121.058, spy: 998976.8132 },
    { date: '12/23', fund: 1378391.699      , benchmark: 1001987.393, spy: 1005370.265 },
    { date: '12/24', fund: 1406413.336      , benchmark: 1002688.785, spy: 1009994.968 },
    { date: '12/25', fund: 1436470.023      , benchmark: 1008003.035, spy: 1013226.952 },
    { date: '12/26', fund: 1495934.621      , benchmark: 1012740.649, spy: 1013226.952 },
    //{ date: '12/27', fund: 1496185.221      , benchmark: 1013753.39, spy: 1012922.984 },
   // { date: '12/28', fund: 1498643.049      , benchmark: 1013753.39, spy: 1012922.984 },
    { date: '12/29', fund: 1355049.594      , benchmark: 1013753.39, spy: 1012922.984 },
    { date: '12/30', fund: 1375655.767      , benchmark: 1014158.891, spy: 1009377.753 },
    { date: '12/31', fund: 1374830.457      , benchmark: 1014158.891, spy: 1007964.625 },
    //{ date: '01/01', fund: 1376081.177     , benchmark: 1015071.634, spy: 1000505.686 },
    { date: '01/02', fund: 1377852.417     , benchmark: 1015071.634, spy: 1000505.686 },
    //{ date: '01/03', fund: 1378814.657     , benchmark: 1015071.634, spy: 1002406.647 },
    //{ date: '01/04', fund: 1380586.147     , benchmark: 1015071.634, spy: 1002406.647 },
    { date: '01/05', fund: 1382588.657     , benchmark: 1015071.634, spy: 1002406.647 },
    { date: '01/06', fund: 1382130.627     , benchmark: 1029079.623, spy: 1008822.05 },
    { date: '01/07', fund: 1381406.86      , benchmark: 1044515.817, spy: 1015076.746 },
    { date: '01/08', fund: 1382115.729     , benchmark: 1045038.075, spy: 1011625.485 },
    { date: '01/09', fund: 1381904.899     , benchmark: 1044306.548, spy: 1011726.648 },
    //{ date: '01/10', fund: 1382074.405     , benchmark: 1053914.169, spy: 1018302.871 },
    //{ date: '01/11', fund: 1383278.252     , benchmark: 1053914.169, spy: 1018302.871 },
    { date: '01/12', fund: 1383670.204     , benchmark: 1053914.169, spy: 1018302.871 },
    { date: '01/13', fund: 1387904.783     , benchmark: 1065401.833, spy: 1019932.156 },
    { date: '01/14', fund: 1389012.074     , benchmark: 1058583.261, spy: 1017994.285 },
    { date: '01/15', fund: 1388142.444     , benchmark: 1055301.653, spy: 1012598.915 },
    { date: '01/16', fund: 1387911.304     , benchmark: 1051819.158, spy: 1015231.672 },
    //{ date: '01/17', fund: 1387823.43      , benchmark: 1049084.428, spy: 1014622.533 },
    { date: '01/18', fund: 1385390.097     , benchmark: 1049084.428, spy: 1014622.533 },
    

  ];


  const keyMetrics = [
    { label: 'Total Return', fund: '38.54%', benchmark: '0.66%' },
    { label: 'Average Daily Return', fund: '0.94%', benchmark: '0.04%' },
    { label: 'Maximum Drawdown', fund: '-9.58%', benchmark: '-2.60%' },
    { label: 'Win Rate', fund: '68.29%', benchmark: '37.50%' },
    { label: 'Calmar Ratio', fund: '32.33', benchmark: '0.25' },
    { label: 'Sortino Ratio', fund: '5.31', benchmark: '0.05' },
  ];

  // 响应式图表配置
  const chartHeight = isMobile ? 280 : isTablet ? 350 : 450;
  const tickFontSize = isMobile ? 10 : isTablet ? 11 : 12;
  const legendFontSize = isMobile ? 10 : isTablet ? 11 : 12;

  return (
    <Box sx={{
      py: { xs: 6, sm: 8, md: 10 },
      px: { xs: 2, sm: 3, md: 4 },
      bgcolor: '#000'
    }}>
      {/* Title Section - moved outside Container */}
      <Box sx={{ 
        textAlign: 'center', 
        mb: { xs: 4, sm: 5, md: 8 },
        px: { xs: 1, sm: 2 }
      }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3rem' },
            mb: { xs: 1.5, md: 2 },
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          Performance Comparison
        </Typography>
        <Typography
          sx={{
            color: '#888',
            fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1.1rem' },
            maxWidth: '800px',
            mx: 'auto',
            px: { xs: 1, sm: 2 },
            lineHeight: 1.5,
          }}
        >
          Data as of Jan 18, 2026 | Benchmark: S&P500 and Shanghai securities composite index
        </Typography>
      </Box>

      <Box>
        {/* Cumulative Return Chart */}
        <Paper
          sx={{
            p: { xs: 2.5, sm: 3, md: 4.5 },
            bgcolor: '#111',
            border: '1px solid #222',
            borderRadius: 2,
            textAlign: 'center',
            width: '100%',
            overflow: 'hidden',
            mb: { xs: 2, sm: 3, md: 4 },
          }}
        >
          <Typography
            variant="h5"
            sx={{
              mb: { xs: 2.5, sm: 3, md: 3.5 },
              fontWeight: 600,
              fontSize: { xs: '1.15rem', sm: '1.3rem', md: '1.5rem' },
              lineHeight: 1.3,
            }}
          >
            Cumulative NAV Growth
          </Typography>
          <Box sx={{
            height: chartHeight,
            width: '100%',
            minWidth: '100%',
            mt: { xs: 1, md: 0 },
          }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={performanceData}
                margin={{
                  top: isMobile ? 15 : 25,
                  right: isMobile ? 10 : isTablet ? 20 : 35,
                  left: isMobile ? 5 : isTablet ? 15 : 25,
                  bottom: isMobile ? 15 : 25
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis
                  dataKey="date"
                  stroke="#666"
                  tick={{
                    fill: '#aaa',
                    fontSize: tickFontSize
                  }}
                  height={40}
                  interval={isMobile ? 2 : 0}
                />
                <YAxis
                  stroke="#666"
                  tick={{
                    fill: '#aaa',
                    fontSize: tickFontSize
                  }}
                  width={isMobile ? 45 : isTablet ? 55 : 65}
                  label={{
                    value: 'NAV',
                    angle: -90,
                    position: 'insideLeft',
                    fill: '#aaa',
                    style: { fontSize: tickFontSize }
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #333',
                    borderRadius: 4,
                    color: '#fff',
                    fontSize: isMobile ? 11 : 13,
                  }}
                />
                <Legend
                  wrapperStyle={{
                    fontSize: legendFontSize,
                    paddingTop: isMobile ? 10 : 20
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="fund"
                  stroke="#ffffff"
                  strokeWidth={isMobile ? 2 : 3}
                  dot={{ r: isMobile ? 2 : 4 }}
                  activeDot={{ r: isMobile ? 4 : 6 }}
                  name="M.E.C Fund"
                />
                <Line
                  type="monotone"
                  dataKey="benchmark"
                  stroke="#666"
                  strokeWidth={isMobile ? 1.5 : 2}
                  strokeDasharray="5 5"
                  name="Shanghai securities composite index"
                />
                <Line
                  type="monotone"
                  dataKey="spy"
                  stroke="#444"
                  strokeWidth={isMobile ? 1 : 1.5}
                  name="S&P 500"
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Paper>


        <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} justifyContent="center">
            {/* Disclaimer */}
            <Grid item xs={12}>
              <Typography
                sx={{
                  mt: { xs: 4, sm: 5, md: 6 },
                  mb: { xs: 2, md: 0 },
                  textAlign: 'center',
                  fontSize: { xs: '0.72rem', sm: '0.75rem', md: '0.85rem' },
                  color: '#666',
                  fontStyle: 'italic',
                  maxWidth: '800px',
                  mx: 'auto',
                  px: { xs: 2, sm: 3 },
                  lineHeight: 1.6,
                }}
              >
                Note: The above represents simulated/live performance since fund inception on Dec 10, 2025.
                Past performance does not guarantee future results. Investment involves risks.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Key Metrics - moved outside Container */}
      <Paper
        sx={{
          p: { xs: 2.5, sm: 3, md: 4.5 },
          bgcolor: '#111',
          border: '1px solid #222',
          borderRadius: 2,
          height: '100%',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          mt: { xs: 4, sm: 5, md: 6 },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            mb: { xs: 2.5, sm: 3, md: 3.5 },
            fontWeight: 600,
            fontSize: { xs: '1.15rem', sm: '1.3rem', md: '1.5rem' },
            lineHeight: 1.3,
          }}
        >
          Key Performance Metrics
        </Typography>
        <Box sx={{ 
          flexGrow: 1, 
          overflow: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }} sx={{ 
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)'
          }}>
            {keyMetrics.map((metric, idx) => (
              <Grid item xs={6} key={idx}>
                <Box
                  sx={{
                    p: { xs: 1.5, sm: 1.75, md: 2.25 },
                    bgcolor: 'rgba(255,255,255,0.03)',
                    borderRadius: 1.5,
                    border: '1px solid #222',
                    height: '100%',
                    textAlign: 'center',
                    minHeight: { xs: 95, sm: 105, md: 120 },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.05)',
                      borderColor: '#333',
                    }
                  }}
                >
                  <Typography sx={{
                    fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                    color: '#aaa',
                    mb: { xs: 1, md: 1.25 },
                    lineHeight: 1.3,
                  }}>
                    {metric.label}
                  </Typography>
                  <Typography sx={{
                    fontSize: { xs: '1.05rem', sm: '1.15rem', md: '1.3rem' },
                    fontWeight: 600,
                    mb: { xs: 0.75, md: 1 },
                    lineHeight: 1.2,
                  }}>
                    {metric.fund}
                  </Typography>
                  <Typography sx={{
                    fontSize: { xs: '0.72rem', sm: '0.75rem', md: '0.85rem' },
                    color: '#666',
                    lineHeight: 1.3,
                  }}>
                    Benchmark: {metric.benchmark}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default PerformanceSection;