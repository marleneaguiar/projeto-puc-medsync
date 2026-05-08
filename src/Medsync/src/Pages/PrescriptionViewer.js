import React from "react";
import { View, StyleSheet, Image, Alert } from "react-native";
import { Text, Button } from "react-native-paper";
import Header from "../components/Header";

const PrescriptionViewer = ({ route, navigation, item: propItem }) => {
  const item = propItem || route?.params?.item;

  const handleShare = () => {
    Alert.alert("Ação simulada", "Compartilhar / Download");
  };

  return (
    <View style={styles.container}>
      <Header
        title="Visualizar documento"
        onBack={() =>
          navigation && navigation.goBack ? navigation.goBack() : null
        }
      />

      <View style={styles.content}>
        {item && item.docFormat === "image" ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.pdfPlaceholder}>
            <Text>Visualização de PDF (simulada):</Text>
            <Text style={{ marginTop: 8, fontWeight: "bold" }}>
              {item?.fileName}
            </Text>
          </View>
        )}

        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={handleShare}
            style={{ marginRight: 8 }}
          >
            Compartilhar
          </Button>
          <Button
            onPress={() =>
              navigation && navigation.goBack ? navigation.goBack() : null
            }
          >
            Fechar
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "90%", height: "70%" },
  pdfPlaceholder: {
    width: "90%",
    height: "70%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  actions: { flexDirection: "row", marginTop: 16 },
});

export default PrescriptionViewer;
