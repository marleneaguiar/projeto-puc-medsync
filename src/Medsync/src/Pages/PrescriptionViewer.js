import React from "react";
import { View, StyleSheet, Image, Alert } from "react-native";
import { Text, Button, IconButton } from "react-native-paper";
import Header from "../components/Header";

import receitaFernanda from "../../assets/receita_dr_fernanda_lima.png";
import receitaAna from "../../assets/receita_dr_ana_costa.png";

const LOCAL_IMAGES = {
  receita_dr_fernanda_lima: receitaFernanda,
  receita_dr_ana_costa: receitaAna,
};

const PrescriptionViewer = ({ route, navigation, item: propItem }) => {
  const item = propItem || route?.params?.item;

  const handleShare = () => {
    Alert.alert(
      "Ação simulada",
      "Compartilhamento realizado de forma simulada.",
    );
  };

  const handleDownload = () => {
    Alert.alert("Ação simulada", "Download realizado de forma simulada.");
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
        {(() => {
          if (!item)
            return (
              <View style={styles.pdfPlaceholder}>
                <Text>Nenhum documento selecionado.</Text>
              </View>
            );

          if (item.docFormat === "image") {
            const source = item.imageUrl
              ? { uri: item.imageUrl }
              : LOCAL_IMAGES[item.imageKey] || null;

            if (source) {
              return (
                <Image
                  source={source}
                  style={styles.image}
                  resizeMode="contain"
                />
              );
            }

            return (
              <View style={styles.pdfPlaceholder}>
                <IconButton icon="image-off" size={48} />
                <Text>Nenhuma imagem disponível para visualização.</Text>
              </View>
            );
          }

          return (
            <View style={styles.pdfPlaceholder}>
              <Text>Visualização de PDF (simulada):</Text>
              <Text style={{ marginTop: 8, fontWeight: "bold" }}>
                {item?.fileName || "Arquivo não informado"}
              </Text>
            </View>
          );
        })()}

        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={handleShare}
            style={{ marginRight: 8 }}
          >
            Compartilhar
          </Button>

          <Button
            mode="contained"
            onPress={handleDownload}
            style={{ marginRight: 8 }}
          >
            Download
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
