-- ============================================================
-- MODELO FÍSICO - MedSync
-- Banco: PostgreSQL
-- ============================================================
 
-- ============================================================
-- PACIENTE 
-- ============================================================
CREATE TABLE paciente (
    id_paciente     SERIAL          PRIMARY KEY,
    nome            VARCHAR(150)    NOT NULL,
    email           VARCHAR(150)    NOT NULL UNIQUE,
    senha           VARCHAR(255)    NOT NULL,  -- armazenar hash (bcrypt, etc.)
    telefone        VARCHAR(20),
    cpf             CHAR(11)        NOT NULL UNIQUE
);
 
-- ============================================================
-- CLINICA
-- ============================================================
CREATE TABLE clinica (
    id_clinica      SERIAL          PRIMARY KEY,
    nome            VARCHAR(150)    NOT NULL,
    endereco        VARCHAR(255)    NOT NULL,
    cidade          VARCHAR(100)    NOT NULL,
    estado          CHAR(2)         NOT NULL,
    telefone        VARCHAR(20)
);
 
-- ============================================================
-- MEDICO
-- ============================================================
CREATE TABLE medico (
    id_medico           SERIAL          PRIMARY KEY,
    id_clinica          INT             NOT NULL REFERENCES clinica(id_clinica) ON DELETE RESTRICT,
    crm                 VARCHAR(20)     NOT NULL UNIQUE,
    especialidade       VARCHAR(100)    NOT NULL,               -- corrigido: "iespecialidade" no DER
    valor_consulta      NUMERIC(10, 2)  NOT NULL CHECK (valor_consulta >= 0),
    atende_convenio     BOOLEAN         NOT NULL DEFAULT FALSE,
    foto_url            VARCHAR(500),
    data_visualizacao   TIMESTAMP
);
 
-- ============================================================
-- AGENDA
-- ============================================================
CREATE TABLE agenda (
    id_agenda   SERIAL      PRIMARY KEY,
    id_medico   INT         NOT NULL REFERENCES medico(id_medico) ON DELETE CASCADE,
    data        DATE        NOT NULL,
    hora        TIME        NOT NULL,
    disponivel  BOOLEAN     NOT NULL DEFAULT TRUE,
    UNIQUE (id_medico, data, hora)   -- evita slots duplicados para o mesmo médico
);
 
-- ============================================================
-- CONSULTA
-- ============================================================
CREATE TABLE consulta (
    id_consulta         SERIAL          PRIMARY KEY,
    id_agenda           INT             NOT NULL REFERENCES agenda(id_agenda) ON DELETE RESTRICT,
    id_paciente         INT             NOT NULL REFERENCES paciente(id_paciente) ON DELETE RESTRICT,
    id_medico           INT             NOT NULL REFERENCES medico(id_medico) ON DELETE RESTRICT,
    data_hora           TIMESTAMP       NOT NULL,
    status              VARCHAR(50)     NOT NULL DEFAULT 'agendada'
                            CHECK (status IN ('agendada', 'confirmada', 'realizada', 'cancelada', 'nao_compareceu')),
    primeira_consulta   BOOLEAN         NOT NULL DEFAULT FALSE,
    observacoes         TEXT
);
 
-- ============================================================
-- HISTORICO_STATUS
-- Registra cada mudança de status de uma consulta (auditoria)
-- ============================================================
CREATE TABLE historico_status (
    id_historico    SERIAL          PRIMARY KEY,
    id_consulta     INT             NOT NULL REFERENCES consulta(id_consulta) ON DELETE CASCADE,
    status          VARCHAR(50)     NOT NULL,
    data_hora       TIMESTAMP       NOT NULL DEFAULT NOW()
);
 
-- ============================================================
-- DOCUMENTO
-- Documentos anexados a uma consulta (laudos, receitas, etc.)
-- ============================================================
CREATE TABLE documento (
    id_documento    SERIAL          PRIMARY KEY,
    id_consulta     INT             NOT NULL REFERENCES consulta(id_consulta) ON DELETE CASCADE,
    tipo            VARCHAR(100)    NOT NULL,   -- ex: 'receita', 'laudo', 'exame'
    descricao       TEXT,
    url_arquivo     VARCHAR(500)    NOT NULL,
    data            DATE            NOT NULL DEFAULT CURRENT_DATE
);
 
-- ============================================================
-- AVALIACAO
-- Avaliação feita pelo paciente após a consulta
-- ============================================================
CREATE TABLE avaliacao (
    id_avaliacao    SERIAL  PRIMARY KEY,
    id_consulta     INT     NOT NULL REFERENCES consulta(id_consulta) ON DELETE CASCADE,
    id_paciente     INT     NOT NULL REFERENCES paciente(id_paciente) ON DELETE CASCADE,
    nota            SMALLINT NOT NULL CHECK (nota BETWEEN 1 AND 5),
    comentario      TEXT,
    data            DATE    NOT NULL DEFAULT CURRENT_DATE,
    UNIQUE (id_consulta, id_paciente)  -- um paciente avalia cada consulta apenas uma vez
);

-- ============================================================
-- ÍNDICES (performance)
-- ============================================================
CREATE INDEX idx_agenda_medico_data    ON agenda(id_medico, data);
CREATE INDEX idx_consulta_paciente     ON consulta(id_paciente);
CREATE INDEX idx_consulta_medico       ON consulta(id_medico);
CREATE INDEX idx_historico_consulta    ON historico_status(id_consulta);
CREATE INDEX idx_documento_consulta    ON documento(id_consulta);
CREATE INDEX idx_avaliacao_medico      ON avaliacao(id_consulta);
