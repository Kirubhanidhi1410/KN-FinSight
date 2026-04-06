import React, { useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import AppLayout from './components/AppLayout';

function App() {
  const isDarkMode = useSelector((state) => state.ui.isDarkMode);

  const theme = useMemo(() => createTheme({
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      primary: { main: '#3A6FF8' },
      secondary: { main: '#8E3AF8' },
      background: {
        default: isDarkMode ? '#0A0D14' : '#F4F7FE',
        paper: isDarkMode ? '#141824' : '#FFFFFF',
      },
      text: {
        primary: isDarkMode ? '#FFFFFF' : '#1B254B',
        secondary: isDarkMode ? '#9499A8' : '#A3AED0',
      }
    },
    typography: {
      fontFamily: 'Outfit, sans-serif',
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            boxShadow: isDarkMode ? '0 4px 30px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(112, 144, 176, 0.08)',
            backgroundColor: isDarkMode ? 'rgba(20, 24, 36, 0.7)' : '#FFFFFF',
            backdropFilter: isDarkMode ? 'blur(12px)' : 'none',
            border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '12px',
          }
        }
      }
    }
  }), [isDarkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/insights" element={<Insights />} />
          </Routes>
        </AppLayout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
