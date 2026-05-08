import React, { useState, useEffect } from "react";
import { View, StyleSheet, FlatList, Modal, Image, Alert } from "react-native";
import { TextInput, Text, Button } from "react-native-paper";
import Header from "../components/Header";
import PrescriptionCard from "../components/PrescriptionCard";
import NoPrescriptions from "../components/NoPrescriptions";
import prescriptionsData from "../data/prescriptions.json";

const PrescriptionsScreen = ({ navigation }) => {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    setData(prescriptionsData);
    setFiltered(prescriptionsData);
  }, []);

  useEffect(() => {
    if (!query) return setFiltered(data);
    const q = query.toLowerCase();
    setFiltered(
      data.filter(
        (item) =>
          item.doctorName.toLowerCase().includes(q) ||
          item.documentType.toLowerCase().includes(q) ||
          (item.fileName || "").toLowerCase().includes(q),
      ),
    );
  }, [query, data]);

  const handleView = (item) => {
    setCurrent(item);
    setModalVisible(true);
  };

  const handleShare = () => {
    Alert.alert("Ação simulada", "Compartilhar / Download");
  };

  const renderItem = ({ item }) => (
    <PrescriptionCard item={item} onView={handleView} />
  );

  return (
    <View style={styles.container}>
      <Header
        title="Prescrições e Documentos"
        onBack={() => navigation?.goBack && navigation.goBack()}
      />

      <View style={styles.content}>
        <TextInput
          placeholder="Buscar por médico, tipo ou arquivo"
          value={query}
          onChangeText={setQuery}
          style={styles.search}
          mode="outlined"
        />

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <NoPrescriptions
              onRefresh={() => {
                setData(prescriptionsData);
                setFiltered(prescriptionsData);
              }}
              onExplore={() => navigation?.goBack && navigation.goBack()}
            />
          }
        />
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <Header
            title="Visualizar documento"
            onBack={() => setModalVisible(false)}
          />
          <View style={styles.modalContent}>
            {current && current.docFormat === "image" ? (
              <Image
                source={{ uri: current.imageUrl }}
                style={styles.previewImage}
                resizeMode="contain"
              />
            ) : (
              <View style={styles.pdfPlaceholder}>
                <Text>Visualização de PDF (simulada):</Text>
                <Text style={{ marginTop: 8, fontWeight: "bold" }}>
                  {current?.fileName}
                </Text>
              </View>
            )}

            <View style={styles.modalActions}>
              <Button
                mode="contained"
                onPress={handleShare}
                style={{ marginRight: 8 }}
              >
                Compartilhar
              </Button>
              <Button onPress={() => setModalVisible(false)}>Fechar</Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
