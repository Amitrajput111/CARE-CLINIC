import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const startBooking = ({ doctor = null, service = null } = {}) => {
    if (doctor) setSelectedDoctor(doctor);
    if (service) setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeBooking = () => {
    setIsModalOpen(false);
  };

  const resetBooking = () => {
    setSelectedDoctor(null);
    setSelectedService(null);
    setIsModalOpen(false);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedDoctor,
        setSelectedDoctor,
        selectedService,
        setSelectedService,
        isModalOpen,
        startBooking,
        closeBooking,
        resetBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
