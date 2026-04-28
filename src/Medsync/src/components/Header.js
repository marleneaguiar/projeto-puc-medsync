import React from "react";
import { Appbar, Provider as PaperProvider } from "react-native-paper";

const Header = ({ title, onBack, onSearch, onMore }) => {
  return (
    <Appbar.Header>
      <Appbar.BackAction onPress={onBack} />
      <Appbar.Content title={title} />
      <Appbar.Action icon="magnify" onPress={onSearch} />
      <Appbar.Action icon="dots-vertical" onPress={onMore} />
    </Appbar.Header>
  );
};


export default Header;