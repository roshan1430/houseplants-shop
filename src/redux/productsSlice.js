import { createSlice } from '@reduxjs/toolkit';

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [
      { id: 1, name: 'Snake Plant', price: 250, category: 'Low Light' },
      { id: 2, name: 'Pothos', price: 200, category: 'Low Light' },
      { id: 3, name: 'Aloe Vera', price: 300, category: 'Succulent' },
      { id: 4, name: 'Peace Lily', price: 400, category: 'Flowering' },
      { id: 5, name: 'Spider Plant', price: 180, category: 'Air Purifying' },
      { id: 6, name: 'ZZ Plant', price: 350, category: 'Low Light' },
    ],
  },
  reducers: {}
});
export default productsSlice.reducer;
