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

import { formatarData } from "./Formatter";

import Buttons from "./Buttons";
import Step1Data from "./Step1Data";
import Step2Horario from "./Step2Horario";
import Step3Detalhes from "./Step3Detalhes";
import Step4Confirmacao from "./Step4Confirmacao";
import Cabecalho from "./Cabecalho";

const STEPS = [Step1Data, Step2Horario, Step3Detalhes, Step4Confirmacao];
const STEPTITLE = [
  "Selecione uma data",
  "Escolha um horário",
  "Forneça detalhes",
  "Confirme seu agendamento",
];

// --- Componente principal ---
const AgendamentoModal = ({doctor}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({ data: null, horario: null });
  const StepTitle = STEPTITLE[currentStep];
  const StepComponent = STEPS[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === STEPS.length - 1;

  const [sucesso, setSucesso] = useState(false);

  const [dadosConfirmados, setDadosConfirmados] = useState(null);

  const handleNext = () => {
    if (isLast) {
      setDadosConfirmados(formData);
      setModalVisible(false);
      setCurrentStep(0);
      setFormData({
        data: null,
        horario: null,
        nome: null,
        convenio: null,
        primeiraConsulta: "sim",
        comentario: null,
      });
      setSucesso(true);
    } else {
      setCurrentStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (isFirst) {
      setModalVisible(false);
      setCurrentStep(0);
      setFormData({
        data: null,
        horario: null,
        nome: null,
        convenio: null,
        primeiraConsulta: "sim",
        comentario: null,
      });
    } else {
      setCurrentStep((s) => s - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleBack}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {/* Conteúdo do passo atual */}
            
            <View style={{ flexDirection: "column" }}>
              <Cabecalho title={StepTitle} medico={doctor.name} especialidade={doctor.specialty}/>
              <StepComponent formData={formData} setFormData={setFormData} />
            </View>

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

      <Modal animationType="fade" visible={sucesso} transparent={true}>
        <View style={styles.overlay}>
          <View style={styles.cardSucesso}>
            <View style={styles.iconeContainer}>
              <Text style={styles.icone}>✓</Text>
            </View>

            <Text style={styles.titulo}>Agendamento confirmado!</Text>
            <Text style={styles.subtitulo}>
              Sua consulta foi agendada com sucesso.
            </Text>

            <TouchableOpacity
              style={styles.btnSucesso}
              onPress={() => setSucesso(false)}
            >
              <Text style={styles.btnSucessoText}>Ok, entendido!</Text>
            </TouchableOpacity>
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
  container: {
    marginTop: 22,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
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
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  cardSucesso: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 28,
    width: "85%",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  iconeContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "green",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  icone: {
    fontSize: 32,
    color: "white",
    fontWeight: "bold",
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A5276",
    marginBottom: 6,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 14,
    color: "gray",
    marginBottom: 20,
    textAlign: "center",
  },
  resumo: {
    width: "100%",
    backgroundColor: "#2196F314",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#5DADE2",
    padding: 12,
    marginBottom: 24,
  },
  resumoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  resumoLabel: {
    fontSize: 13,
    color: "gray",
  },
  resumoValue: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1A5276",
  },
  divider: {
    height: 0.5,
    backgroundColor: "#5DADE2",
    opacity: 0.3,
  },
  btnSucesso: {
    backgroundColor: "#5DADE2",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 32,
    width: "100%",
    alignItems: "center",
  },
  btnSucessoText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
});

export default AgendamentoModal;
