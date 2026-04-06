import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Box, Drawer, List, ListItem, ListItemButton, 
  ListItemIcon, ListItemText, Typography, useTheme 
} from '@mui/material';
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  PieChart, 
  Wallet 
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: ArrowRightLeft },
  { name: 'Insights', path: '/insights', icon: PieChart },
];

const SidebarContent = () => {
  const theme = useTheme();

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{ 
          width: 40, height: 40, borderRadius: '10px', 
          background: 'linear-gradient(135deg, #3A6FF8 0%, #8E3AF8 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff'
        }}>
          <Wallet size={24} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
          KN FinSight.
        </Typography>
      </Box>

      <List sx={{ px: 2, flex: 1, mt: 2 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <ListItem key={item.name} disablePadding sx={{ mb: 1 }}>
              <NavLink 
                to={item.path} 
                style={({ isActive }) => ({
                  textDecoration: 'none',
                  width: '100%',
                  color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                })}
              >
                {({ isActive }) => (
                  <ListItemButton 
                    sx={{
                      borderRadius: '12px',
                      backgroundColor: isActive ? (theme.palette.mode === 'dark' ? 'rgba(58, 111, 248, 0.15)' : 'rgba(58, 111, 248, 0.08)') : 'transparent',
                      '&:hover': {
                        backgroundColor: isActive ? (theme.palette.mode === 'dark' ? 'rgba(58, 111, 248, 0.2)' : 'rgba(58, 111, 248, 0.12)') : (theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)')
                      }
                    }}
                  >
                    <ListItemIcon sx={{ 
                      minWidth: 40, 
                      color: isActive ? theme.palette.primary.main : theme.palette.text.secondary 
                    }}>
                      <Icon size={20} />
                    </ListItemIcon>
                    <ListItemText 
                      primary={item.name} 
                      primaryTypographyProps={{ 
                        fontWeight: isActive ? 600 : 500,
                        fontSize: '1rem'
                      }} 
                    />
                  </ListItemButton>
                )}
              </NavLink>
            </ListItem>
          );
        })}
      </List>
      
      <Box sx={{ p: 3 }}>
        <Typography variant="body2" color="text.secondary" align="center">
          © 2026 FinDash UI
        </Typography>
      </Box>
    </Box>
  );
};

const Sidebar = ({ mobileOpen, handleDrawerToggle, drawerWidth, isMobile }) => {
  const theme = useTheme();

  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              borderRight: 'none',
              background: theme.palette.background.paper,
              backgroundImage: 'none',
            },
          }}
        >
          <SidebarContent />
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth, 
              borderRight: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0,0,0,0.05)',
              background: theme.palette.background.paper,
            },
          }}
          open
        >
          <SidebarContent />
        </Drawer>
      )}
    </Box>
  );
};

export default Sidebar;
