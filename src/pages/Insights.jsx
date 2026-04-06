import React from 'react';
import { Box, Grid, Card, CardContent, Typography, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Zap, AlertCircle, TrendingDown, Target } from 'lucide-react';

const Insights = () => {
  const theme = useTheme();
  const transactions = useSelector(state => state.transactions.transactions);
  const expenses = transactions.filter(t => t.type === 'expense');
  const catMap = {};
  expenses.forEach(e => {
    catMap[e.category] = (catMap[e.category] || 0) + e.amount;
  });

  let topCategory = { name: 'None', amount: 0 };
  Object.keys(catMap).forEach(key => {
    if (catMap[key] > topCategory.amount) {
      topCategory = { name: key, amount: catMap[key] };
    }
  });

  const InsightCard = ({ title, desc, icon: Icon, color, delay }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }}>
      <Card sx={{ borderRadius: '12px', height: '100%', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{
          position: 'absolute', top: 0, left: 0,
          width: 6, height: '100%',
          background: color,
        }} />
        <CardContent sx={{ p: { xs: 2, sm: 3 }, pl: { xs: 3, sm: 4 }, display: 'flex', gap: 2, alignItems: 'center' }}>
          <Box sx={{ p: 1.5, borderRadius: '12px', background: `${color}15`, color: color }}>
            <Icon size={24} />
          </Box>
          <Box>
            <Typography variant="subtitle1" fontWeight={700} mb={0.5}>{title}</Typography>
            <Typography variant="body2" color="text.secondary" lineHeight={1.5} sx={{ fontSize: '0.85rem' }}>
              {desc}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <InsightCard
            title="Highest Spending Category"
            desc={<>Your highest spending is on <strong>{topCategory.name}</strong>, totaling <strong>${topCategory.amount.toLocaleString()}</strong>. Consider setting a budget limit to control expenses in this category.</>}
            icon={AlertCircle}
            color="#F43F5E"
            delay={0.1}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <InsightCard
            title="Monthly Comparison"
            desc="With discounts, you spent 15% less this month. Keep up the good savings!"
            icon={TrendingDown}
            color="#22C55E"
            delay={0.2}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <InsightCard
            title="Savings Goal On Track"
            desc="Based on your current income vs expense margin, you will hit your Emergency Fund goal 2 weeks earlier than expected."
            icon={Target}
            color="#3A6FF8"
            delay={0.3}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <InsightCard
            title="Upcoming Subscriptions"
            desc="You have 3 recurring subscriptions coming up next week totaling $140. Ensure you maintain sufficient balance."
            icon={Zap}
            color="#FBBF24"
            delay={0.4}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Insights;
