import React from 'react';
import { createRoot } from 'react-dom/client';
import { MantineProvider, createTheme, Button, Card, Modal, Badge, TextInput, Textarea } from '@mantine/core';
import '@mantine/core/styles.css';
import './styles.css';
import App from './App.jsx';

const theme = createTheme({
  primaryColor: 'violet', defaultRadius: 'md',
  fontFamily: 'Onest, sans-serif',
  colors: { violet: ['#F5F0FC', '#EEE6FA', '#E8DDF7', '#DDCEF2', '#D3BFEF', '#7956C8', '#5B36B8', '#4B299E', '#3D2185', '#301967'] },
  primaryShade: 6,
  fontSizes: { sm: '0.875rem', md: '1rem' },
  headings: { fontWeight: '600', sizes: {
    h1: { fontSize: '4rem', lineHeight: '1.05', fontFamily: 'Unbounded, Onest, sans-serif' },
    h2: { fontSize: '1.5rem', lineHeight: '1.25', fontFamily: 'Unbounded, Onest, sans-serif' },
    h3: { fontSize: '1.5rem', lineHeight: '1.25', fontFamily: 'Unbounded, Onest, sans-serif' },
    h4: { fontSize: '1.375rem', lineHeight: '1.3' },
  } },
  components: {
    Button: Button.extend({ defaultProps: { radius: 14 } }),
    Card: Card.extend({ defaultProps: { radius: 32, padding: 24 } }),
    Badge: Badge.extend({ defaultProps: { radius: 'xl' } }),
    Modal: Modal.extend({ defaultProps: {
      size: 520, radius: 24, padding: 24, transitionProps: { duration: 0 },
      overlayProps: { color: '#24212B', backgroundOpacity: 0.4, blur: 0 },
    } }),
    TextInput: TextInput.extend({ defaultProps: { radius: 12 } }),
    Textarea: Textarea.extend({ defaultProps: { radius: 12 } }),
  },
});

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider theme={theme} forceColorScheme="light"><App /></MantineProvider>
  </React.StrictMode>,
);
