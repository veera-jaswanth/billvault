import React, { createContext, useContext } from 'react';
import { useDeviceId } from '../hooks/useDeviceId';

const DeviceContext = createContext();

export const DeviceProvider = ({ children }) => {
  const deviceId = useDeviceId();

  return (
    <DeviceContext.Provider value={{ deviceId }}>
      {deviceId ? children : <div className="loading-spinner"></div>}
    </DeviceContext.Provider>
  );
};

export const useDevice = () => useContext(DeviceContext);