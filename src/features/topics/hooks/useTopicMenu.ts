import { useState } from 'react';

export const useTopicMenu = () => {
  const [menuVisible, setMenuVisible] = useState<boolean>(false);
  const onToggleMenu = () => setMenuVisible((prevState) => !prevState);
  const onCloseMenu = () => setMenuVisible(false);
  return {
    menuVisible,
    onToggleMenu,
    onCloseMenu,
  };
};
