import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Box, Typography, Container } from '@mui/material';

const EnvelopeCover = ({ onOpen }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });

    // 创建波纹效果
    if (Math.random() > 0.7) {
      const newRipple = {
        id: Date.now(),
        x: x,
        y: y,
        size: Math.random() * 20 + 10,
      };
      setRipples(prev => [...prev.slice(-5), newRipple]);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRipples(prev => prev.filter(ripple =>
        Date.now() - ripple.id < 1000
      ));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#000000',
        zIndex: 10000,
        cursor: 'pointer',
        overflow: 'hidden',
      }}
      onClick={onOpen}
      onMouseMove={handleMouseMove}
    >
      {/* 动态波纹背景 */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, 
              rgba(255, 255, 255, 0.05) 0%, 
              rgba(255, 255, 255, 0.02) 40%, 
              transparent 70%
            )
          `,
          transition: 'background 0.3s ease',
        }}
      >
        {/* 动态波纹 */}
        {ripples.map(ripple => (
          <motion.div
            key={ripple.id}
            initial={{
              opacity: 0.5,
              scale: 0,
              x: ripple.x,
              y: ripple.y,
            }}
            animate={{
              opacity: 0,
              scale: 3,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            style={{
              position: 'absolute',
              width: ripple.size,
              height: ripple.size,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
          />
        ))}
      </Box>

      {/* 信封线条框架 */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          height: '90%',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '20px',
          pointerEvents: 'none',
        }}
      >
        {/* 信封四角装饰 */}
        {[
          { top: '20px', left: '20px', borderRight: '2px solid rgba(255, 255, 255, 0.3)', borderBottom: '2px solid rgba(255, 255, 255, 0.3)' },
          { top: '20px', right: '20px', borderLeft: '2px solid rgba(255, 255, 255, 0.3)', borderBottom: '2px solid rgba(255, 255, 255, 0.3)' },
          { bottom: '20px', left: '20px', borderRight: '2px solid rgba(255, 255, 255, 0.3)', borderTop: '2px solid rgba(255, 255, 255, 0.3)' },
          { bottom: '20px', right: '20px', borderLeft: '2px solid rgba(255, 255, 255, 0.3)', borderTop: '2px solid rgba(255, 255, 255, 0.3)' },
        ].map((style, index) => (
          <Box
            key={index}
            sx={{
              position: 'absolute',
              width: '50px',
              height: '50px',
              ...style,
              pointerEvents: 'none',
            }}
          />
        ))}
      </Box>

      {/* 中心内容 */}
      <Container
        maxWidth="md"
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* 公司徽章 */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Box
              sx={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                border: '3px solid rgba(255, 255, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 40px',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  color: '#ffffff',
                  fontWeight: 900,
                  letterSpacing: '5px',
                  fontSize: '2.5rem',
                }}
              >
                M.E.C
              </Typography>
            </Box>
          </motion.div>

          {/* 主标题 */}
          <Typography
            variant="h1"
            sx={{
              color: '#ffffff',
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 300,
              letterSpacing: '10px',
              mb: 3,
              textTransform: 'uppercase',
            }}
          >
            INVITATION
          </Typography>

          {/* 副标题 */}
          <Typography
            variant="h2"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: { xs: '1.2rem', md: '1.8rem' },
              fontWeight: 300,
              mb: 6,
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Exclusive Preview: M.E.C Macro-Driven Alpha Fund
          </Typography>

          {/* 交互提示 */}
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Typography
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                fontSize: '1.1rem',
                letterSpacing: '2px',
                borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                py: 2,
                display: 'inline-block',
                px: 4,
              }}
            >
              CLICK TO OPEN
            </Typography>
          </motion.div>

          {/* 装饰性箭头 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ marginTop: '40px' }}
          >
            <Box
              sx={{
                width: '0',
                height: '0',
                borderLeft: '15px solid transparent',
                borderRight: '15px solid transparent',
                borderTop: '20px solid rgba(255, 255, 255, 0.3)',
                margin: '0 auto',
              }}
            />
          </motion.div>
        </motion.div>
      </Container>

      {/* 底部装饰文字 */}
      <Typography
        sx={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(255, 255, 255, 0.2)',
          fontSize: '0.8rem',
          letterSpacing: '3px',
          textAlign: 'center',
          width: '100%',
        }}
      >
        CONFIDENTIAL • FOR QUALIFIED INVESTORS • BY INVITATION ONLY
      </Typography>
    </Box>
  );
};

export default EnvelopeCover;