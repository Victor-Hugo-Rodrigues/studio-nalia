export type Servico = {
  id: string;
  nome: string;
  descricao: string;
  imagem: number;
};

export const servicos: Servico[] = [
  {
    id: "sobrancelha",
    nome: "Design de sobrancelha",
    descricao: "Modelagem que valoriza o formato do seu rosto.",
    imagem: require("../../assets/services/01_sobrancelha.png"),
  },
  {
    id: "cilios",
    nome: "Extensão de cílios",
    descricao: "Olhar marcante com acabamento natural.",
    imagem: require("../../assets/services/02_cilios.png"),
  },
  {
    id: "tranca",
    nome: "Tranças",
    descricao: "Estilos para realçar sua beleza e identidade.",
    imagem: require("../../assets/services/03_tranca.png"),
  },
];
