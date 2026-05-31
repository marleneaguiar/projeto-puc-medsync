import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Modal,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import CardCatalog from "../components/CardCatalog";
import Tittle from "../components/Tittle";
import { doctors } from "../data/doctors";

import PerfilMedico from "../Pages/PerfilMedico";
import { useNavigation } from "@react-navigation/native";

function SearchInput({ value, onChangeText }) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.header}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={15} color="#9999" />
        <TextInput
          placeholder="Buscar médico"
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          returnKeyType="search"
        />
      </View>

      <Pressable onPress={() => setModalVisible(true)}>
        <Ionicons name="menu" size={24} color="#5dade2" />
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Filtre por localização</Text>

            <Text style={styles.modalItem}>Rio de Janeiro</Text>
            <Text style={styles.modalItem}>São Paulo</Text>
            <Text style={styles.modalItem}>Juiz de Fora</Text>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const filterOptions = [
  "Todos",
  "Pediatria",
  "Odontologia",
  "Cardiologia",
  "Ortopedia",
];

function Filters({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerFilters}>
        {filterOptions.map((item) => {
          const isSelected = selected === item;

          return (
            <Pressable
              key={item}
              onPress={() => onSelect(item)}
              style={isSelected ? styles.filterSelected : styles.filter}
            >
              <Text
                style={
                  isSelected ? styles.filterSelectedText : styles.filterText
                }
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Todos");

  const navigation = useNavigation();

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      selectedFilter === "Todos" ||
      doctor.specialty.toLowerCase() === selectedFilter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      <Tittle />

      <SearchInput value={search} onChangeText={setSearch} />

      <Filters selected={selectedFilter} onSelect={setSelectedFilter} />

      <ScrollView contentContainerStyle={styles.content}>
        {filteredDoctors.map((doctor) => (
          <CardCatalog
            key={doctor.id}
            doctor={doctor}
            onPress={() =>
              navigation.navigate("PerfilMedico", { id: doctor.id })
            }
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 32,
    paddingVertical: 15,
    backgroundColor: "#fff",
  },

  content: {
    gap: 8,
  },

  header: {
    flexDirection: "row",
    paddingVertical: 13,
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerFilters: {
    flexDirection: "row",
    paddingVertical: 13,
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },

  headerfilters: {
    flexDirection: "row",
    paddingLeft: 13,
    justifyContent: "space-between",
    alignItems: "center",
  },

  input: {
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: "#fff",
    width: "90%",
  },

  input: {
    flex: 1,
    marginLeft: 8,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333",
  },

  modalItem: {
    fontSize: 15,
    paddingVertical: 10,
    color: "#333",
  },

  filterSelected: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    paddingHorizontal: 15,
    height: 30,
    backgroundColor: "#5dade2",
    color: "#fff",
  },

  filterSelectedText: {
    color: "#fff",
  },

  filter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 100,
    paddingHorizontal: 15,
    height: 30,
    backgroundColor: "#fff",
  },

  filterText: {
    color: "#333",
  },
});
