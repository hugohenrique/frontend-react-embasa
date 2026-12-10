import type { Perfil, Prioridade, Situacao, TipoOrdem } from "./dominio/ordem.ts";

export const SENHA_PADRAO = "campo2026";

export const usuariosIniciais: { id: string; login: string; nome: string; perfil: Perfil; equipe: string }[] = [
  { id: "u-ana", login: "ana.ribeiro", nome: "Ana Ribeiro", perfil: "tecnico", equipe: "Equipe Norte" },
  { id: "u-bruno", login: "bruno.matos", nome: "Bruno Matos", perfil: "tecnico", equipe: "Equipe Norte" },
  { id: "u-paula", login: "paula.teixeira", nome: "Paula Teixeira", perfil: "tecnico", equipe: "Equipe Norte" },
  { id: "u-carla", login: "carla.nunes", nome: "Carla Nunes", perfil: "supervisor", equipe: "Equipe Norte" },
  { id: "u-diego", login: "diego.prado", nome: "Diego Prado", perfil: "gestor", equipe: "Regional Norte" },
];

type OrdemInicial = {
  tipo: TipoOrdem;
  descricao: string;
  prioridade: Prioridade;
  situacao: Situacao;
  logradouro: string;
  numero: string;
  bairro: string;
  janela: [number, number];
  prazoHoras: number;
  tecnico: string | null;
};

export const ordensIniciais: OrdemInicial[] = [
  { tipo: "vazamento_rede", descricao: "Vazamento na calçada, água correndo para a sarjeta.", prioridade: "alta", situacao: "em_execucao", logradouro: "Rua das Palmeiras", numero: "214", bairro: "Jardim das Mangueiras", janela: [8, 10], prazoHoras: 4, tecnico: "u-ana" },
  { tipo: "troca_hidrometro", descricao: "Hidrômetro embaçado, leitura impossível.", prioridade: "media", situacao: "agendada", logradouro: "Travessa São Jorge", numero: "18", bairro: "Vila Esperança", janela: [10, 12], prazoHoras: 10, tecnico: "u-ana" },
  { tipo: "religacao", descricao: "Religação após pagamento confirmado.", prioridade: "alta", situacao: "agendada", logradouro: "Avenida Beira Rio", numero: "1020", bairro: "Parque das Águas", janela: [13, 14], prazoHoras: 6, tecnico: "u-ana" },
  { tipo: "ligacao_nova", descricao: "Ligação nova em imóvel recém-construído.", prioridade: "baixa", situacao: "agendada", logradouro: "Rua Projetada 3", numero: "s/n", bairro: "Recanto Verde", janela: [14, 16], prazoHoras: 48, tecnico: "u-ana" },
  { tipo: "desobstrucao_esgoto", descricao: "Retorno de esgoto no ralo da área de serviço.", prioridade: "alta", situacao: "agendada", logradouro: "Rua do Cruzeiro", numero: "77", bairro: "Alto do Cruzeiro", janela: [16, 17], prazoHoras: 3, tecnico: "u-ana" },
  { tipo: "vazamento_rede", descricao: "Vazamento antes do hidrômetro.", prioridade: "media", situacao: "concluida", logradouro: "Rua das Acácias", numero: "45", bairro: "Conjunto Bela Vista", janela: [7, 8], prazoHoras: 8, tecnico: "u-ana" },
  { tipo: "troca_hidrometro", descricao: "Hidrômetro parado há duas leituras.", prioridade: "media", situacao: "a_caminho", logradouro: "Rua Sete de Setembro", numero: "301", bairro: "Vila Esperança", janela: [9, 11], prazoHoras: 9, tecnico: "u-bruno" },
  { tipo: "vazamento_rede", descricao: "Afundamento do asfalto com água minando.", prioridade: "alta", situacao: "impedida", logradouro: "Avenida Central", numero: "890", bairro: "Parque das Águas", janela: [8, 9], prazoHoras: 2, tecnico: "u-bruno" },
  { tipo: "religacao", descricao: "Religação solicitada pelo atendimento.", prioridade: "media", situacao: "agendada", logradouro: "Rua das Flores", numero: "12", bairro: "Jardim das Mangueiras", janela: [11, 12], prazoHoras: 8, tecnico: "u-bruno" },
  { tipo: "ligacao_nova", descricao: "Ligação nova para comércio.", prioridade: "baixa", situacao: "agendada", logradouro: "Rua do Comércio", numero: "55", bairro: "Centro", janela: [14, 17], prazoHoras: 72, tecnico: "u-bruno" },
  { tipo: "desobstrucao_esgoto", descricao: "Caixa de inspeção transbordando.", prioridade: "alta", situacao: "no_local", logradouro: "Rua Nova", numero: "230", bairro: "Recanto Verde", janela: [9, 10], prazoHoras: 3, tecnico: "u-paula" },
  { tipo: "vazamento_rede", descricao: "Vazamento no cavalete.", prioridade: "media", situacao: "agendada", logradouro: "Rua da Paz", numero: "9", bairro: "Conjunto Bela Vista", janela: [10, 12], prazoHoras: 10, tecnico: "u-paula" },
  { tipo: "troca_hidrometro", descricao: "Troca preventiva por idade do hidrômetro.", prioridade: "baixa", situacao: "agendada", logradouro: "Rua Bahia", numero: "410", bairro: "Alto do Cruzeiro", janela: [13, 15], prazoHoras: 96, tecnico: "u-paula" },
  { tipo: "vazamento_rede", descricao: "Água limpa escorrendo pela parede do muro.", prioridade: "alta", situacao: "nao_atribuida", logradouro: "Rua dos Coqueiros", numero: "66", bairro: "Vila Esperança", janela: [9, 18], prazoHoras: 4, tecnico: null },
  { tipo: "desobstrucao_esgoto", descricao: "Mau cheiro e esgoto na rua.", prioridade: "alta", situacao: "nao_atribuida", logradouro: "Travessa do Rio", numero: "3", bairro: "Parque das Águas", janela: [9, 18], prazoHoras: 5, tecnico: null },
  { tipo: "religacao", descricao: "Religação com urgência médica informada.", prioridade: "alta", situacao: "nao_atribuida", logradouro: "Rua Esperança", numero: "120", bairro: "Centro", janela: [9, 18], prazoHoras: 6, tecnico: null },
  { tipo: "troca_hidrometro", descricao: "Hidrômetro com lacre rompido.", prioridade: "media", situacao: "nao_atribuida", logradouro: "Rua das Mangueiras", numero: "501", bairro: "Jardim das Mangueiras", janela: [9, 18], prazoHoras: 24, tecnico: null },
  { tipo: "ligacao_nova", descricao: "Ligação nova em loteamento.", prioridade: "baixa", situacao: "nao_atribuida", logradouro: "Rua Projetada 7", numero: "s/n", bairro: "Recanto Verde", janela: [9, 18], prazoHoras: 120, tecnico: null },
  { tipo: "vazamento_rede", descricao: "Vazamento no ramal, pressão baixa na casa.", prioridade: "media", situacao: "nao_atribuida", logradouro: "Rua Ipiranga", numero: "77", bairro: "Conjunto Bela Vista", janela: [9, 18], prazoHoras: 20, tecnico: null },
];
