import { useState } from "react";

export const useTopicsFilters = () => {
  const [onlyMy, setOnlyMy] = useState(true);
  const [showPinned, setShowPinned] = useState(true);

  const toggleOnlyMy = () => {
    setOnlyMy((prevState) => !prevState);
  };

  const toggleShowPinned = () => {
    setShowPinned((prevState) => !prevState);
  };

  return {
    onlyMy,
    showPinned,
    toggleOnlyMy,
    toggleShowPinned,
  };
};
