import { Typography, Container, Box } from '@mui/material';
import { AddOrders, AddProduct } from './components';

function App() {
  return (
    <Container maxWidth="xl" style={{ padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" component="h1" gutterBottom>
          Microshop
        </Typography>
      </Box>
      <Box display="flex" justifyContent="space-between" width="100%" mb={4}>
        <Box width="48%">
          <AddProduct />
        </Box>
        <Box width="48%">
          <AddOrders />
        </Box>
      </Box>
    </Container>
  );
}

export default App;
