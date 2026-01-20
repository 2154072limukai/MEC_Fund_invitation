import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import EnvelopeCover from './components/EnvelopeCover';
import EnvelopeReveal from './components/EnvelopeReveal';
import HeroSection from './components/HeroSection';
import StrategySection from './components/StrategySection';
import PerformanceSection from './components/PerformanceSection';
import TeamSection from './components/TeamSection';
import ContactForm from './components/ContactForm';
import './App.css';

// 创建黑白主题
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ffffff' },
    secondary: { main: '#000000' },
    background: { default: '#000000', paper: '#0a0a0a' },
    text: { primary: '#ffffff', secondary: '#aaaaaa' },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.01em' },
    body1: { lineHeight: 1.7 },
  },
});

function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app">
        {/* 信封封面 */}
        {!isEnvelopeOpen && (
          <EnvelopeCover onOpen={handleOpenEnvelope} />
        )}

        {/* 信封展开 + 内容 */}
        <EnvelopeReveal isOpen={isEnvelopeOpen}>
          <HeroSection />
          <StrategySection />
          <PerformanceSection />
          <TeamSection />
          <ContactForm />

          {/* 装饰性元素 */}
          <div className="grid-pattern"></div>
          <div className="floating-dots"></div>
        </EnvelopeReveal>
      </div>
    </ThemeProvider>
  );
}

export default App;