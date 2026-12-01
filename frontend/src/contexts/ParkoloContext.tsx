import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { PARKING_LIST, type ParkingType } from "../data";

interface ParkingContextValue {
  parkingList: ParkingType[];
  setStatus: (id: number, status: ParkingType["status"]) => void;
}

export const ParkingContext = createContext<ParkingContextValue | undefined>(
  undefined,
);

interface ParkingProviderProps {
  children: ReactNode;
}

export function ParkingProvider({ children }: ParkingProviderProps) {
  const [parkingList, setParkingList] =
    useState<ParkingType[]>(PARKING_LIST);

  function setStatus(id: number, status: ParkingType["status"]) {
    setParkingList((prevList) =>
      prevList.map((parking) =>
        parking.id === id ? { ...parking, status } : parking,
      ),
    );
  }

  return (
    <ParkingContext.Provider value={{ parkingList, setStatus }}>
      {children}
    </ParkingContext.Provider>
  );
}

export function useParkingContext() {
  const context = useContext(ParkingContext);
  if (context === undefined) {
    throw new Error("The app can only be run through the ParkingProvider.");
  }
  return context;
}

export default ParkingProvider;