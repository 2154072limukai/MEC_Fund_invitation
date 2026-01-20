import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box } from '@mui/material';

const EnvelopeReveal = ({ isOpen, children }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            minHeight: '100vh',
            overflow: 'hidden',
          }}
        >
          {/* 信封展开动画 */}
          <motion.div
            key="envelope-animation"
            initial={{ scale: 1, opacity: 1 }}
            animate={{
              scale: [1, 1.2, 0],
              opacity: [1, 0.5, 0],
              rotateX: [0, 45, 90],
            }}
            transition={{
              duration: 1.2,
              ease: [0.4, 0, 0.2, 1],
            }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: '#000000',
              zIndex: 9999,
              transformOrigin: 'center center',
              pointerEvents: 'none',
            }}
          />

          {/* 纸张展开效果 */}
          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
              y: '100vh',
              rotateY: 90,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
              rotateY: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: "easeOut",
            }}
            style={{
              position: 'relative',
              zIndex: 1,
            }}
          >
            {/* 装饰性撕开边缘效果 */}
            <Box
              sx={{
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: { xs: '-15px', sm: '-18px', md: '-20px' },
                  left: '0',
                  width: '100%',
                  height: { xs: '30px', sm: '35px', md: '40px' },
                  background: `
                    repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 8px,
                      rgba(255, 255, 255, 0.1) 8px,
                      rgba(255, 255, 255, 0.1) 16px
                    )
                  `,
                  zIndex: 2,
                  pointerEvents: 'none',
                  display: 'block', // 确保在移动端也显示
                },
              }}
            >
              {/* 内容区域 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: showContent ? 1 : 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                {children}
              </motion.div>
            </Box>
          </motion.div>

          {/* 展开时的光线效果 */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0, 2, 3] }}
            transition={{ duration: 1.5, delay: 0.2 }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
              zIndex: 9998,
              pointerEvents: 'none',
            }}
          />
        </Box>
      )}
    </AnimatePresence>
  );
};

export default EnvelopeReveal;