import React, { useEffect, useState, useCallback } from "react";
import {
  StyleSheet,
  FlatList,
  Alert,
  View,
  TextInput as RNTextInput,
} from "react-native";
import { Text, Button } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import Container from "../components/Container";
import Body from "../components/Body";
import PrescriptionCard from "../components/PrescriptionCard";
import NoPrescriptions from "../components/NoPrescriptions";
import prescriptionsData from "../data/prescriptions.json";

const PrescriptionsScreen = ({ navigation, route }) => {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const consultaId = route?.params?.consultaId;

  useEffect(() => {
    console.log(
      "Prescriptions data:",
      prescriptionsData,
      "consultaId:",
      consultaId,
    );

    const list = Array.isArray(prescriptionsData) ? prescriptionsData : [];
    if (!Array.isArray(prescriptionsData)) {
      console.warn(
        "[Prescriptions] prescriptions.json não é um array. Carregando lista vazia.",
      );
    }

    setData(list);

    const listForConsulta = consultaId
      ? list.filter((it) => String(it.consultaId) === String(consultaId))
      : list;

    setFiltered(listForConsulta);
  }, [consultaId]);

  useEffect(() => {
    if (!query || query.trim() === "") {
      // reaplica filtro por consulta quando query limpa
      const base = consultaId
        ? data.filter((it) => String(it.consultaId) === String(consultaId))
        : data;
      setFiltered(base);
      return;
    }

    const q = query.toLowerCase();

    try {
      const base = consultaId
        ? data.filter((it) => String(it.consultaId) === String(consultaId))
        : data;

      const filteredData = base.filter((item) => {
        if (!item) return false;
        return (
          (item.doctorName && item.doctorName.toLowerCase().includes(q)) ||
          (item.documentType && item.documentType.toLowerCase().includes(q)) ||
          (item.fileName && item.fileName.toLowerCase().includes(q)) ||
          (item.consultaInfo && item.consultaInfo.toLowerCase().includes(q))
        );
      });

      setFiltered(filteredData);
    } catch (err) {
      console.error("[Prescriptions] Erro ao filtrar:", err);
      setFiltered([]);
    }
  }, [query, data]);

  const handleView = (item) => {
    console.log("[Prescriptions] Visualizar item:", item && item.id);
    if (navigation && navigation.navigate) {
      navigation.navigate("PrescriptionViewer", { item });
    }
  };

  const renderItem = ({ item }) => {
    return (
      <PrescriptionCard
        item={item}
        onView={() => handleView(item)}
        navigation={navigation}
      />
    );
  };

  const safeRenderItem = useCallback(
    ({ item }) => {
      if (!item) return null;
      try {
        return renderItem({ item });
      } catch (err) {
        console.error("[Prescriptions] Erro ao renderizar item:", err, item);
        return null;
      }
    },
    [navigation],
  );

  return (
    <Container>
      <Body style={{ flex: 1, paddingHorizontal: 20 }}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={15} color="#999" />
          <RNTextInput
            placeholder="Buscar por médico, tipo ou arquivo"
            value={query}
            onChangeText={setQuery}
            style={styles.input}
            returnKeyType="search"
          />
        </View>

        {consultaId ? (
          <View style={{ marginBottom: 8 }}>
            <Text style={{ color: "#444" }}>
              {`Exibindo documentos da consulta ${consultaId}`}
            </Text>
            <Button
              mode="text"
              onPress={() => {
                // limpar filtro de consulta
                setFiltered(data);
                setQuery("");
              }}
            >
              Mostrar todos
            </Button>
          </View>
        ) : null}

        <View style={{ marginBottom: 6 }}>
          <Text
            style={{ color: "#444" }}
          >{`Resultados: ${filtered.length}`}</Text>
        </View>
        <FlatList
          style={{ flex: 1 }}
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={safeRenderItem}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 90 }}
          ListEmptyComponent={
            <NoPrescriptions
              onRefresh={() => {
                console.log("[Prescriptions] Recarregando dados");
                const list = Array.isArray(prescriptionsData)
                  ? prescriptionsData
                  : [];
                setData(list);
                setFiltered(list);
              }}
              onExplore={() => {
                console.log("[Prescriptions] Navegando de volta");
                navigation?.goBack && navigation.goBack();
              }}
            />
          }
        />
      </Body>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { flex: 1, paddingTop: 12 },
  search: { marginHorizontal: 12, marginBottom: 6, borderRadius: 12 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: "#fff",
    width: "100%",
  },
  input: {
    flex: 1,
    marginLeft: 8,
    height: 40,
  },
  empty: { textAlign: "center", marginTop: 24, color: "#666" },
  modalContainer: { flex: 1, backgroundColor: "#fff" },
  modalContent: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: { width: "90%", height: "70%" },
  pdfPlaceholder: {
    width: "90%",
    height: "70%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  modalActions: { flexDirection: "row", marginTop: 16 },
});

export default PrescriptionsScreen;
