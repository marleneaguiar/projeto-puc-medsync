import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Avatar, Button, Text } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";

const getInitials = (name) => {
  if (!name) return "Dr";
  const parts = name.split(" ");
  const initials = parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return initials.toUpperCase();
};

const PrescriptionCard = ({ item, onView, navigation }) => {
  return (
    <Card style={styles.card}>
      <Card.Title
        title={item.doctorName}
        subtitle={`${item.specialty} • ${item.documentType}`}
        left={(props) => (
          <Avatar.Text size={48} label={getInitials(item.doctorName)} />
        )}
        right={(props) => (
          <View style={styles.rightIcons}>
            <Icon
              name={item.docFormat === "pdf" ? "file-pdf" : "image"}
              size={22}
              color="#555"
            />
          </View>
        )}
      />
      <Card.Content>
        <Text style={styles.dateText}>{item.date}</Text>
        {item.consultaInfo ? (
          <Text
            style={styles.origemText}
          >{`Origem: ${item.consultaInfo}`}</Text>
        ) : null}
      </Card.Content>
      <Card.Actions>
        <Button
          onPress={() => {
            if (navigation && navigation.navigate) {
              navigation.navigate("PrescriptionViewer", { item });
            } else {
              onView && onView(item);
            }
          }}
          mode="contained"
        >
          Ver documento
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 12,
  },
  rightIcons: {
    marginRight: 6,
    justifyContent: "center",
  },
  dateText: {
    color: "#555",
    marginTop: 6,
  },
  origemText: {
    color: "#888",
    marginTop: 4,
    fontSize: 12,
  },
});

export default PrescriptionCard;
