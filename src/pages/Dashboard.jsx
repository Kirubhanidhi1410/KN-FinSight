import React from 'react';
import { Box, Grid, Card, CardContent, Typography, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
const COLORS = ['#3A6FF8', '#8E3AF8', '#22C55E', '#EF4444', '#FBBF24', '#F43F5E'];
const Dashboard = () => {
  const theme = useTheme();
  const transactions = useSelector(state => state.transactions.transactions);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const totalBalance = totalIncome - totalExpense;
  const trendData = [
    { name: '01 Apr', balance: 3500 },
    { name: '02 Apr', balance: 3380 },
    { name: '03 Apr', balance: 4835 },
    { name: '04 Apr', balance: 4635 },
    { name: '05 Apr', balance: totalBalance },
  ];
  const categoryMap = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });
  const categoryData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  }));

  const MetricCard = ({ title, value, icon: Icon, color, percent }) => (
    <motion.div variants={itemVariants}>
      <Card sx={{ borderRadius: '12px', height: '100%', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{
          position: 'absolute', top: -20, right: -20,
          width: 100, height: 100, borderRadius: '50%',
          background: color, opacity: 0.1, filter: 'blur(20px)'
        }} />
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" color="text.secondary" fontWeight={600} mb={1}>
                {title}
              </Typography>
              <Typography variant="h4" fontWeight={800}>
                ${value.toLocaleString()}
              </Typography>
            </Box>
            <Box sx={{ p: 1.5, borderRadius: '12px', background: `${color}15`, color: color }}>
              <Icon size={24} />
            </Box>
          </Box>
          <Typography variant="body2" sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 0.5, color: percent >= 0 ? '#22C55E' : '#EF4444', fontWeight: 600 }}>
            {percent >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {Math.abs(percent)}% <Typography component="span" variant="body2" color="text.secondary" ml={0.5}>vs last month</Typography>
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Box component={motion.div} variants={containerVariants} initial="hidden" animate="visible" >
      <Grid container spacing={3} mb={3} justifyContent="center">
        <Grid item xs={12} md={4}>
          <MetricCard title="Total Balance" value={totalBalance} icon={DollarSign} color="#3A6FF8" percent={+12.5} />
        </Grid>
        <Grid item xs={12} md={4}>
          <MetricCard title="Total Income" value={totalIncome} icon={TrendingUp} color="#22C55E" percent={+8.2} />
        </Grid>
        <Grid item xs={12} md={4}>
          <MetricCard title="Total Expense" value={totalExpense} icon={TrendingDown} color="#EF4444" percent={-4.1} />
        </Grid>
      </Grid>

      <Grid container spacing={3} justifyContent="center">
        <Grid item xs={12} lg={8}>
          <motion.div variants={itemVariants} style={{ height: '100%' }}>
            <Card sx={{ borderRadius: '20px', p: 1, height: '100%', }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={3}>Balance Trend</Typography>
                <Box sx={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.4} />
                          <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary }} />
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: theme.palette.background.paper,
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: '8px'
                        }}
                      />
                      <Area type="monotone" dataKey="balance" stroke={theme.palette.primary.main} strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} lg={4}>
          <motion.div variants={itemVariants} style={{ height: '100%' }}>
            <Card sx={{ borderRadius: '20px', p: 1, height: '100%' }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={3}>Spending Breakdown</Typography>
                <Box sx={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: theme.palette.background.paper,
                          borderRadius: '8px',
                          border: `1px solid ${theme.palette.divider}`,
                        }}
                      />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
