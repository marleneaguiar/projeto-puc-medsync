import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";

import Buttons from "./Buttons";
import Step1Data from "./Step1Data";
import Step2Horario from "./Step2Horario";
import Step3Detalhes from "./Step3Detalhes";
import Step4Confirmacao from "./Step4Confirmacao";

const STEPS = [Step1Data, Step2Horario, Step3Detalhes, Step4Confirmacao];

// --- Componente principal ---
const AgendamentoModal = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({ data: null, horario: null });

  const StepComponent = STEPS[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      // Aqui você submete o agendamento
      setModalVisible(false);
      setCurrentStep(0);
    } else {
      setCurrentStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (isFirst) {
      setModalVisible(false);
      setCurrentStep(0);
    } else {
      setCurrentStep((s) => s - 1);
    }
  };

  return (
    <View style={styles.centeredView}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleBack}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {/* Conteúdo do passo atual */}
            <StepComponent formData={formData} setFormData={setFormData} />

            {/* Botões de navegação */}
            <View style={{ alignSelf: "center", marginTop: 10 }}>
              <Buttons
                title1={isFirst ? "Cancelar" : "Voltar"}
                title2={isLast ? "Confirmar" : "Próximo"}
                onPress1={handleBack}
                onPress2={handleNext}
                isLast={isLast}
              />
            </View>
          </View>
        </View>
      </Modal>

      <TouchableHighlight
        style={styles.openButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.textStyle}>Novo Agendamento</Text>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    width: "100%",
  },
  modalView: {
    width: "90%",
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "left",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  openButton: {
    backgroundColor: "#5DADE2",
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    width: "90%",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
});

export default AgendamentoModal;
