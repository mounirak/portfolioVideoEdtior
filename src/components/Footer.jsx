import React from 'react';
import { Box, Container, Typography, Grid, Button, useTheme, useMediaQuery } from '@mui/material';
import { styled } from '@mui/material/styles';
import EmailIcon from '@mui/icons-material/Email';
import InstagramIcon from '@mui/icons-material/Instagram';

// Custom icons for X, YouTube, and Discord
const XIcon = () => (
  <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
  </svg>
);

const DiscordIcon = () => (
  <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
    <path d="M14.82 4.26a10.14 10.14 0 0 0-.53 1.1 14.66 14.66 0 0 0-4.58 0 10.14 10.14 0 0 0-.53-1.1 16 16 0 0 0-4.13 1.3 17.33 17.33 0 0 0-3 11.59 16.6 16.6 0 0 0 5.07 2.59A12.89 12.89 0 0 0 8.23 18a9.65 9.65 0 0 1-1.71-.83 3.39 3.39 0 0 0 .42-.33 11.66 11.66 0 0 0 10.12 0q.21.18.42.33a10.84 10.84 0 0 1-1.71.84 12.41 12.41 0 0 0 1.08 1.78 16.44 16.44 0 0 0 5.06-2.59 17.22 17.22 0 0 0-3-11.59 16.09 16.09 0 0 0-4.09-1.35zM8.68 14.81a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.93 1.93 0 0 1 1.8 2 1.93 1.93 0 0 1-1.8 2zm6.64 0a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.92 1.92 0 0 1 1.8 2 1.92 1.92 0 0 1-1.8 2z"/>
  </svg>
);

const ContactSection = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  background: '#eddaba',
  padding: theme.spacing(8, 0),
  position: 'relative',
}));

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const contactMethods = [
    {
      icon: <EmailIcon sx={{ fontSize: 32, color: '#ff5404' }} />,
      title: 'Email',
      value: 'dezitch@gmail.com',
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=dezitch@gmail.com',
      description: 'Send me an email anytime'
    },
    {
      icon: <XIcon />,
      title: 'X (Twitter)',
      value: '@Dezitch',
      link: 'https://x.com/Dezitch',
      description: 'Follow me on X'
    },
    {
      icon: <YouTubeIcon />,
      title: 'YouTube',
      value: 'Video Editor',
      link: 'https://ytjobs.co/talent/profile/36547?r=991',
      description: 'Check my profile'
    },
    {
      icon: <DiscordIcon />,
      title: 'Discord',
      value: 'videoeditor',
      link: 'https://discord.com/users/836920547262201906',
      description: 'Connect on Discord'
    },
    {
      icon: <InstagramIcon sx={{ fontSize: 32, color: '#ff5404' }} />,
      title: 'Instagram',
      value: '@videoeditor',
      link: 'https://www.instagram.com/dezitch/',
      description: 'Follow on Instagram'
    }
  ];

  return (
    <ContactSection id="contact">
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: isMobile ? 8 : 10 }}>
          <Box 
            sx={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 3,
              py: 1.5,
              borderRadius: '25px',
              background: 'rgba(255, 84, 4, 0.1)',
              border: '1px solid rgba(255, 84, 4, 0.2)',
              mb: 4
            }}
          >
            <Box sx={{ width: 8, height: 8, background: '#ff5404', borderRadius: '50%' }} />
            <Typography 
              variant="caption" 
              sx={{ 
                color: '#071925',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: 1.5,
              }}
            >
              LET'S CONNECT
            </Typography>
          </Box>
          
          <Typography 
            variant="h2" 
            sx={{ 
              color: '#071925',
              fontWeight: 800,
              mb: 3,
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
              fontFamily: '"fontspace", sans-serif',
              lineHeight: 1.1,
            }}
          >
            Ready to <span style={{ color: '#ff5404' }}>Create</span>
            <br />
            Something Amazing?
          </Typography>

          <Typography 
            variant="h6" 
            sx={{ 
              color: '#071925',
              fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.4rem' },
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6,
              fontFamily: '"FontPort", sans-serif',
              fontWeight: 400,
              opacity: 0.9,
              mb: 4,
            }}
          >
            Let's bring your vision to life with professional video editing that tells your story.
          </Typography>
        </Box>

        {/* Contact Methods Grid */}
        <Grid container spacing={isMobile ? 3 : 4} justifyContent="center" sx={{ mb: 8 }}>
          {contactMethods.map((method, index) => (
            <Grid item xs={isMobile ? 2.4 : 6} md={2.4} key={index}>
              <Box 
                component="a"
                href={method.link}
                target={method.link.startsWith('http') && !method.link.startsWith('mailto') ? '_blank' : '_self'}
                rel={method.link.startsWith('http') && !method.link.startsWith('mailto') ? 'noopener noreferrer' : ''}
                sx={{ 
                  textDecoration: 'none',
                  display: 'block',
                  textAlign: 'center',
                  p: isMobile ? 0 : 4,
                  borderRadius: isMobile ? '50%' : '20px',
                  transition: 'all 0.3s ease',
                  background: isMobile ? 'none' : 'rgba(255, 255, 255, 0.05)',
                  border: isMobile ? 'none' : '2px solid rgba(255, 84, 4, 0.1)',
                  height: isMobile ? 'auto' : '100%',
                  minHeight: isMobile ? 'auto' : '220px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  '&:hover': {
                    background: isMobile ? 'rgba(255, 84, 4, 0.1)' : 'rgba(255, 84, 4, 0.08)',
                    transform: 'translateY(-5px)',
                    borderColor: isMobile ? 'none' : 'rgba(255, 84, 4, 0.3)',
                  }
                }}
              >
                <Box sx={{ 
                  background: 'rgba(255, 84, 4, 0.1)',
                  borderRadius: '50%',
                  width: isMobile ? 50 : 80,
                  height: isMobile ? 50 : 80,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: isMobile ? 'none' : '2px solid rgba(255, 84, 4, 0.2)',
                  margin: '0 auto',
                  marginBottom: isMobile ? 0 : '20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: isMobile ? 'rgba(255, 84, 4, 0.2)' : 'rgba(255, 84, 4, 0.15)',
                  },
                  '& svg': {
                    color: '#ff5404',
                  }
                }}>
                  {method.icon}
                </Box>
                
                {/* Only show text content on larger screens */}
                {!isMobile && (
                  <>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: '#071925',
                        fontSize: '1.1rem',
                        fontFamily: '"FontPort", sans-serif',
                        fontWeight: 700,
                        mb: 1
                      }}
                      style={{ fontFamily: 'fontspace, sans-serif' }}
                    >
                      {method.title}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: '#ff5404',
                        fontSize: '1rem',
                        fontFamily: '"FontPort", sans-serif',
                        fontWeight: 600,
                        mb: 1
                      }}
                      style={{ fontFamily: 'fontspace, sans-serif' }}
                    >
                      {method.value}
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: '#071925',
                        fontFamily: '"FontPort", sans-serif',
                        opacity: 0.8,
                      }}
                      style={{ fontFamily: 'fontspace, sans-serif' }}
                    >
                      {method.description}
                    </Typography>
                  </>
                )}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Footer Bottom */}
        <Box sx={{ textAlign: 'center', pt: 6, borderTop: '1px solid rgba(255, 84, 4, 0.2)' }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#071925',
              opacity: 0.7,
              fontFamily: '"FontPort", sans-serif',
              fontSize: isMobile ? '0.8rem' : '0.875rem',
            }}
            style={{ fontFamily: 'fontspace, sans-serif' }}
          >
            Crafting exceptional video experiences
          </Typography>
        </Box>
      </Container>
    </ContactSection>
  );
};

export default Footer;