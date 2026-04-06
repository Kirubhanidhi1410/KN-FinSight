import React, { useState } from 'react';
import { 
  Box, Card, CardContent, Typography, TextField, 
  Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Chip, IconButton, Dialog, 
  DialogTitle, DialogContent, DialogActions, Select, 
  MenuItem, FormControl, InputLabel, useTheme, Grid
} from '@mui/material';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { addTransaction, editTransaction, deleteTransaction } from '../store/transactionsSlice';
import { v4 as uuidv4 } from 'uuid';

const Transactions = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const transactions = useSelector(state => state.transactions.transactions);
  const userRole = useSelector(state => state.ui.userRole);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  const handleOpenModal = (t = null) => {
    if (t) {
      setEditingId(t.id);
      setFormData({
        name: t.name, amount: t.amount, category: t.category, 
        type: t.type, date: t.date
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '', amount: '', category: '', 
        type: 'expense', date: new Date().toISOString().split('T')[0]
      });
    }
    setOpenModal(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.amount || !formData.category) return;
    
    if (editingId) {
      dispatch(editTransaction({ id: editingId, ...formData, amount: parseFloat(formData.amount) }));
    } else {
      dispatch(addTransaction({ id: uuidv4(), ...formData, amount: parseFloat(formData.amount) }));
    }
    setOpenModal(false);
  };

  const handleDelete = (id) => {
    dispatch(deleteTransaction(id));
  };


  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card sx={{ borderRadius: '20px' }}>
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h5" fontWeight={700}>Transactions</Typography>
            
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                placeholder="Search..."
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search size={18} color={theme.palette.text.secondary} style={{ marginRight: 8 }} />,
                  sx: { borderRadius: '12px' }
                }}
              />
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  sx={{ borderRadius: '12px' }}
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="income">Income</MenuItem>
                  <MenuItem value="expense">Expense</MenuItem>
                </Select>
              </FormControl>
              
              {userRole === 'Admin' && (
                <Button 
                  variant="contained" 
                  startIcon={<Plus size={18} />}
                  onClick={() => handleOpenModal()}
                  sx={{ borderRadius: '12px' }}
                >
                  Add New
                </Button>
              )}
            </Box>
          </Box>

          <TableContainer>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>Transaction</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>Status</TableCell>
                  {userRole === 'Admin' && <TableCell align="right" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTransactions.map((row, index) => (
                  <motion.tr 
                    key={row.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    style={{ borderBottom: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}
                  >
                    <TableCell>
                      <Typography fontWeight={600} variant="body2">{row.name}</Typography>
                    </TableCell>
                    <TableCell>{row.category}</TableCell>
                    <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Typography fontWeight={700} color={row.type === 'income' ? '#22C55E' : '#EF4444'}>
                        {row.type === 'income' ? '+' : '-'}${row.amount.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label="Completed" 
                        size="small" 
                        sx={{ 
                          bgcolor: 'rgba(34, 197, 94, 0.1)', 
                          color: '#22C55E',
                          fontWeight: 600
                        }} 
                      />
                    </TableCell>
                    {userRole === 'Admin' && (
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => handleOpenModal(row)} sx={{ color: theme.palette.primary.main }}>
                          <Edit2 size={16} />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleDelete(row.id)} sx={{ color: '#EF4444' }}>
                          <Trash2 size={16} />
                        </IconButton>
                      </TableCell>
                    )}
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
            {filteredTransactions.length === 0 && (
              <Box sx={{ py: 6, textAlign: 'center' }}>
                <Typography color="text.secondary">No transactions found.</Typography>
              </Box>
            )}
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '20px', backgroundImage: 'none' } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editingId ? 'Edit Transaction' : 'Add Transaction'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField 
                fullWidth label="Name" variant="outlined" 
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Amount" variant="outlined" type="number" 
                value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Date" variant="outlined" type="date" 
                value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} 
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Category" variant="outlined" 
                value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select
                  value={formData.type}
                  label="Type"
                  onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <MenuItem value="income">Income</MenuItem>
                  <MenuItem value="expense">Expense</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenModal(false)} color="inherit" sx={{ fontWeight: 600 }}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" sx={{ borderRadius: '10px' }}>
            {editingId ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Transactions;
