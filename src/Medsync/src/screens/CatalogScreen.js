import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import CardCatalog from "../components/CardCatalog";
import Tittle from "../components/Tittle";
import { doctors } from "../data/doctors";

import PerfilMedico from "../Pages/PerfilMedico";
import { useNavigation } from "@react-navigation/native";

function SearchInput({ value, onChangeText }) {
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

      <Pressable>
        <Ionicons name="menu" size={24} color="#5dade2" />
      </Pressable>
    </View>
  );
}

const filterOptions = [
  "Todos",
  "pediatria",
  "dentista",
  "cardiologista",
  "ortopedista",
];

function Filters() {
  const [selected, setSelected] = useState("Todos");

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
              onPress={() => setSelected(item)}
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
  const navigation = useNavigation();
  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Tittle />
      <SearchInput value={search} onChangeText={setSearch} />
      <Filters />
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
