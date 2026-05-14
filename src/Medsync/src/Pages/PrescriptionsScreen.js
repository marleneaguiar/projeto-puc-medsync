import React, { useEffect, useState, useCallback } from "react";
import { StyleSheet, FlatList, Alert, View } from "react-native";
import { TextInput, Text } from "react-native-paper";
import Container from "../components/Container";
import Body from "../components/Body";
import PrescriptionCard from "../components/PrescriptionCard";
import NoPrescriptions from "../components/NoPrescriptions";
import prescriptionsData from "../data/prescriptions.json";

const PrescriptionsScreen = ({ navigation }) => {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    console.log("Prescriptions data:", prescriptionsData);

    const list = Array.isArray(prescriptionsData) ? prescriptionsData : [];
    if (!Array.isArray(prescriptionsData)) {
      console.warn(
        "[Prescriptions] prescriptions.json não é um array. Carregando lista vazia.",
      );
    }

    setData(list);
    setFiltered(list);
  }, []);

  useEffect(() => {
    if (!query || query.trim() === "") {
      setFiltered(data);
      return;
    }

    const q = query.toLowerCase();

    try {
      const filteredData = data.filter((item) => {
        if (!item) return false;
        return (
          (item.doctorName && item.doctorName.toLowerCase().includes(q)) ||
          (item.documentType && item.documentType.toLowerCase().includes(q)) ||
          (item.fileName && item.fileName.toLowerCase().includes(q))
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
      <Body style={{ flex: 1 }}>
        <TextInput
          placeholder="Buscar por médico, tipo ou arquivo"
          value={query}
          onChangeText={setQuery}
          style={styles.search}
          mode="outlined"
        />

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
  search: { marginHorizontal: 12, marginBottom: 6 },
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
