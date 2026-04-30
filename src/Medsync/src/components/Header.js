import React from "react";
import { Appbar } from "react-native-paper";

const Header = ({ title, onBack, onSearch, onMore }) => {
  return (
    // Caso queira Adicionar na página certos elemento do Header coloque
    //   title=""  Adiciona o titulo
    //   onBack={() => {}}  Adiciona a seta de voltar
    //   onSearch={() => {}} Adiciona o icone de pesquisa
    //   onMore={() => {}}   Adiciona o icone de 3 pontos
    <Appbar.Header>
      {onBack && <Appbar.BackAction onPress={onBack} />}
      <Appbar.Content title={title} />
      {onSearch && <Appbar.Action icon="magnify" onPress={onSearch} />}
      {onMore && <Appbar.Action icon="dots-vertical" onPress={onMore} />}
    </Appbar.Header>
  );
};

export default Header;
