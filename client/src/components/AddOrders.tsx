import axios from "axios";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import type { Order } from "../types";

const BASE_URL = "http://localhost:4000";

export default function AddOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [cartProductId, setCartProductId] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    axios.get(`${BASE_URL}/orders`).then((response) => {
      setOrders(response.data);
    });
  }, []);

  const createOrder = async () => {
    if(!cartProductId || quantity < 1) return;
    const res = await axios.post(`${BASE_URL}/orders`, {
      product_id: Number(cartProductId),
      quantity: Number(quantity),
    });
    setOrders((prev) => [...prev, res.data]);
    setCartProductId("");
    setQuantity(1);
  };

  return (
    <Box textAlign="left" width="100%">
      <Typography variant="h5" gutterBottom>
        Create Order
      </Typography>
      <Box display="flex" justifyContent="center" gap={2} mb={2}>
        <TextField
          label="Product ID"
          value={cartProductId}
          onChange={(e) => setCartProductId(e.target.value)}
          fullWidth
        />
        <TextField
          label="Quantity"
          type="number"
          inputProps={{ min: 1 }}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          fullWidth
        />
        <Button fullWidth variant="contained" color="primary" onClick={createOrder}>
          Place Order
        </Button>
      </Box>

      <Typography variant="h5" gutterBottom>
        Orders
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell>Product Price</TableCell>
              <TableCell>Quantity</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell>{o.id}</TableCell>
                <TableCell>{o.name}</TableCell>
                <TableCell>{o.price}</TableCell>
                <TableCell>{o.quantity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}