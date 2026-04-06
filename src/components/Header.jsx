import React from 'react';
import {
  Box, IconButton, Typography, Select, MenuItem,
  Avatar, FormControl, useTheme
} from '@mui/material';
import { Menu as MenuIcon, Moon, Sun } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme, setRole } from '../store/uiSlice';
import { useLocation } from 'react-router-dom';
import profileImg from '../assets/logo.png';

const Header = ({ handleDrawerToggle }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const location = useLocation();
  const { isDarkMode, userRole } = useSelector((state) => state.ui);

  const handleRoleChange = (event) => {
    dispatch(setRole(event.target.value));
  };

  const getPageTitle = () => {
    const path = location.pathname.replace('/', '');
    return path.charAt(0).toUpperCase() + path.slice(1) || 'Dashboard';
  };

  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: theme.palette.mode === 'dark' ? 'rgba(20, 24, 36, 0.7)' : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(16px)',
        p: { xs: 1.5, sm: 2 },
        borderRadius: '12px',
        border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)',
        boxShadow: theme.palette.mode === 'dark' ? '0 4px 30px rgba(0,0,0,0.3)' : '0 4px 20px rgba(112, 144, 176, 0.08)'
      }}
    >
      <Box sx={{
        display: 'flex', alignItems: 'center',
        gap: 1,
        flexGrow: 1
      }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
            display: 'block'
          }}
        >
          {getPageTitle()}
        </Typography>
      </Box>

      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        gap: { xs: 1, sm: 2 },
        justifyContent: 'flex-end'
      }}>
        <FormControl size="small" sx={{ display: { xs: 'none', md: 'block' } }}>
          <Select
            value={userRole}
            onChange={handleRoleChange}
            sx={{
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.85rem',
              '& .MuiSelect-select': { py: 1, px: 2 },
              '& fieldset': {
                borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
              }
            }}
          >
            <MenuItem value="Viewer">Viewer Mode</MenuItem>
            <MenuItem value="Admin">Admin Mode</MenuItem>
          </Select>
        </FormControl>

        <IconButton
          onClick={() => dispatch(toggleTheme())}
          sx={{
            background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
            borderRadius: '10px',
            width: 40,
            height: 40
          }}
        >
          {isDarkMode ? <Sun size={20} color="#FBBF24" /> : <Moon size={20} color="#1B254B" />}
        </IconButton>

        <Avatar
          src={profileImg}
          alt="User Profile"
          sx={{ width: 40, height: 40, border: `2px solid ${theme.palette.primary.main}` }}
        />
      </Box>
    </Box>
  );
};

export default Header;
