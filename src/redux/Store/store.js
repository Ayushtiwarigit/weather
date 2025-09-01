import { configureStore } from '@reduxjs/toolkit';
import authSlice from '../Slice/authSlice';
import weatherSlice from "../Slice/weatherSlice"
const store = configureStore({
  reducer: {
    auth: authSlice,
    weather: weatherSlice,
  },
});

export default store;
