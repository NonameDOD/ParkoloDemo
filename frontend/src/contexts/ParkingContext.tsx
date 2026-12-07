
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { type ParkingType } from "../data";

const link = "http://127.0.0.1:8000/api/parkings/";

type SortBy = "license_plate" | "name" | "parking_space" | "status";

interface ParkingContextValue {
  parkingList: ParkingType[];
  setStatus: (id: number, status: ParkingType["status"]) => void;
  sortBy: SortBy;
  sortAscending: boolean;
  setSort: (column: SortBy) => void;
}

export const ParkingContext = createContext<ParkingContextValue | undefined>(
  undefined,
);

interface ParkingProviderProps {
  children: ReactNode;
}

export function ParkingProvider({ children }: ParkingProviderProps) {
  const [parkingList, setParkingList] = useState<ParkingType[]>([]);

  const [sortBy, setSortBy] = useState<SortBy>("license_plate");
  const [sortAscending, setSortAscending] = useState(true);

  useEffect(() => {
    fetch(link)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch parking data");
        }
        return response.json();
      })
      .then((data) => {
        setParkingList(data);
      })
      .catch((error) => console.error("Parking fetch error:", error));
  }, []);

  function setStatus(id: number, status: ParkingType["status"]) {
    setParkingList((prevList) =>
      prevList.map((parking) =>
        parking.id === id ? { ...parking, status } : parking,
      ),
    );
  }

  function setSort(column: SortBy) {
    if (sortBy === column) {
      setSortAscending((prev) => !prev);
    } else {
      setSortBy(column);
      setSortAscending(true);
    }
  }

  const sortedParkingList = [...parkingList].sort((a, b) => {
    let valueA: string;
    let valueB: string;

    switch (sortBy) {
      case "license_plate":
        valueA = a.user?.license_plate ?? "";
        valueB = b.user?.license_plate ?? "";
        break;

      case "name":
        valueA = a.user?.name ?? "";
        valueB = b.user?.name ?? "";
        break;

      case "parking_space":
        valueA = a.parking_space ?? "";
        valueB = b.parking_space ?? "";
        break;

      case "status":
        valueA = a.status ?? "";
        valueB = b.status ?? "";
        break;
    }

    const result = valueA.localeCompare(valueB, "hu");
    return sortAscending ? result : -result;
  });

  return (
    <ParkingContext.Provider
      value={{
        parkingList: sortedParkingList,
        setStatus,
        sortBy,
        sortAscending,
        setSort,
      }}
    >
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
