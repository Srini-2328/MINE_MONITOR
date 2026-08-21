import { ref, onValue } from "firebase/database";
import { db } from "../firebase/firebase";

export const subscribeToAllTrucks = (
  callback,
  onError
) => {
  const trucksRef = ref(db, "trucks");

  const unsubscribe = onValue(
    trucksRef,
    (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        callback([]);
        return;
      }

      const trucks = Object.entries(data).map(
        ([id, truck]) => ({
          id,
          ...truck,
        })
      );

      callback(trucks);
    },
    (error) => {
      if (onError) onError(error);

    }
  );

  return unsubscribe;
};