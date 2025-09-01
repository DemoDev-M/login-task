/* eslint-disable prettier/prettier */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import BookingList from './pages/BookingList';
import BookingManager from './pages/BookingManager';
import UpdateBooking from './pages/UpdateBooking';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/bookinglist" element={<BookingList />} />
        <Route path="/updatebooking/:bookingId" element={<UpdateBooking />} />
        <Route path="/bookingmanager" element={<BookingManager />} />
      </Routes>
    </BrowserRouter>
  );
};
