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
import type { Product } from "../types";

const BASE_URL = "http://localhost:4000";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios.get(`${BASE_URL}/products`).then((res) => {
      setProducts(res.data);
    });
  }, []);

  const addProduct = async () => {
    if(!name || !price) return;
    const res = await axios.post(`${BASE_URL}/products`, {
      name,
      price: Number(price),
    });
    setProducts([...products, res.data]);
    setName("");
    setPrice("");
  };

  return (
    <Box textAlign="left" width="100%">
      <Typography variant="h5" gutterBottom>
        Add Products
      </Typography>
      <Box display="flex" justifyContent="center" gap={2} mb={2}>
        <TextField
          label="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
        <TextField
          label="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          fullWidth
        />
        <Button variant="contained" fullWidth color="primary" onClick={addProduct}>
          Add Product
        </Button>
      </Box>

      <Typography variant="h5" gutterBottom>
        Products
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>${p.price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}