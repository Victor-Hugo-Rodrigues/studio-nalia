import { useState } from "react";
import { View, Text, TextInput, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

const periods = ["Manhã", "Tarde", "Noite"];

export default function AgendamentoScreen() {
  const router = useRouter();

  const { servico } = useLocalSearchParams<{
    servico?: string;
  }>();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [data, setData] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  function handleSubmit() {
    setErro("");
    setSucesso(false);

    if (!nome.trim()) {
      setErro("Informe seu nome completo.");
      return;
    }

    const telefoneLimpo = telefone.replace(/\D/g, "");

    if (telefoneLimpo.length < 10) {
      setErro("Informe um número de WhatsApp válido.");
      return;
    }

    if (!data.trim()) {
      setErro("Informe a data desejada.");
      return;
    }

    const formatoData = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const resultadoData = data.match(formatoData);

    if (!resultadoData) {
      setErro("Use o formato de data DD/MM/AAAA.");
      return;
    }

    const dia = Number(resultadoData[1]);
    const mes = Number(resultadoData[2]);
    const ano = Number(resultadoData[3]);

    const dataEscolhida = new Date(ano, mes - 1, dia);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataValida =
      dataEscolhida.getFullYear() === ano &&
      dataEscolhida.getMonth() === mes - 1 &&
      dataEscolhida.getDate() === dia;

    if (!dataValida || dataEscolhida < hoje) {
      setErro("Informe uma data válida, a partir de hoje.");
      return;
    }

    if (!periodo) {
      setErro("Selecione o período desejado.");
      return;
    }

    console.log({
      servico,
      nome,
      telefone,
      data,
      periodo,
      observacoes,
    });

    setSucesso(true);
  }

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: "#FAF7F2" }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="px-6 pb-12 pt-14">
        {/* Voltar */}
        <Pressable onPress={() => router.back()} className="mb-8">
          <Text className="text-base font-medium text-[#9A7953]">← Voltar</Text>
        </Pressable>

        {/* Cabeçalho */}
        <View className="mb-8 items-center">
          <Text className="text-4xl font-semibold text-[#C9A87C]">NS</Text>

          <Text className="mt-2 text-xl font-semibold text-[#1A1A1A]">
            Studio Nalia Silva
          </Text>

          <Text className="mt-2 text-sm text-[#6B6B6B]">
            Beleza que realça sua essência
          </Text>
        </View>

        {/* Título */}
        <Text className="text-3xl font-bold text-[#1A1A1A]">Seus dados</Text>

        <Text className="mt-2 text-base text-[#6B6B6B]">
          Preencha as informações para solicitar seu horário.
        </Text>

        {/* Serviço selecionado */}
        <View className="mt-7 rounded-2xl border border-[#C9A87C] bg-[#F5EBDD] p-4">
          <Text className="text-sm text-[#6B6B6B]">Serviço selecionado</Text>

          <Text className="mt-1 text-base font-semibold text-[#2C2C2C]">
            {servico || "Nenhum serviço informado"}
          </Text>
        </View>

        {/* Nome */}
        <Text className="mb-2 mt-7 font-semibold text-[#2C2C2C]">
          Nome completo
        </Text>

        <TextInput
          value={nome}
          onChangeText={setNome}
          placeholder="Digite seu nome"
          placeholderTextColor="#999999"
          autoCapitalize="words"
          className="rounded-xl border border-[#EDE6DC] bg-white px-4 py-4 text-[#1A1A1A]"
        />

        {/* WhatsApp */}
        <Text className="mb-2 mt-5 font-semibold text-[#2C2C2C]">WhatsApp</Text>

        <TextInput
          value={telefone}
          onChangeText={setTelefone}
          placeholder="(34) 99999-9999"
          placeholderTextColor="#999999"
          keyboardType="phone-pad"
          className="rounded-xl border border-[#EDE6DC] bg-white px-4 py-4 text-[#1A1A1A]"
        />

        {/* Data */}
        <Text className="mb-2 mt-5 font-semibold text-[#2C2C2C]">
          Data desejada
        </Text>

        <TextInput
          value={data}
          onChangeText={setData}
          placeholder="DD/MM/AAAA"
          placeholderTextColor="#999999"
          keyboardType="numbers-and-punctuation"
          className="rounded-xl border border-[#EDE6DC] bg-white px-4 py-4 text-[#1A1A1A]"
        />

        {/* Período */}
        <Text className="mb-3 mt-5 font-semibold text-[#2C2C2C]">
          Período preferido
        </Text>

        <View className="flex-row gap-2">
          {periods.map((item) => {
            const selected = periodo === item;

            return (
              <Pressable
                key={item}
                onPress={() => setPeriodo(item)}
                style={{
                  backgroundColor: selected ? "#F5EBDD" : "#FFFFFF",
                  borderColor: selected ? "#C9A87C" : "#EDE6DC",
                }}
                className="flex-1 items-center rounded-xl border py-4"
              >
                <Text className="font-medium text-[#2C2C2C]">{item}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Observações */}
        <Text className="mb-2 mt-5 font-semibold text-[#2C2C2C]">
          Observações (opcional)
        </Text>

        <TextInput
          value={observacoes}
          onChangeText={setObservacoes}
          placeholder="Conte algo que precisamos saber..."
          placeholderTextColor="#999999"
          multiline
          textAlignVertical="top"
          className="min-h-28 rounded-xl border border-[#EDE6DC] bg-white px-4 py-4 text-[#1A1A1A]"
        />

        {/* Mensagem de erro */}
        {erro !== "" && (
          <View className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
            <Text className="text-sm font-medium text-red-700">{erro}</Text>
          </View>
        )}

        {/* Mensagem de sucesso */}
        {sucesso && (
          <View className="mt-5 rounded-xl border border-[#C9A87C] bg-[#F5EBDD] p-4">
            <Text className="text-lg font-semibold text-[#2C2C2C]">
              Solicitação preenchida!
            </Text>

            <Text className="mt-2 text-sm text-[#6B6B6B]">
              Seus dados foram validados. O próximo passo será enviar sua
              solicitação para o Studio.
            </Text>
          </View>
        )}

        {/* Botão */}
        <Pressable
          onPress={handleSubmit}
          className="mt-8 items-center rounded-2xl bg-[#C9A87C] py-4"
        >
          <Text className="font-semibold text-white">
            Solicitar agendamento
          </Text>
        </Pressable>

        {/* Rodapé */}
        <Text className="mt-5 text-center text-xs text-[#6B6B6B]">
          Seu horário será confirmado após análise do Studio.
        </Text>

        <Text className="mt-3 text-center text-xs text-[#6B6B6B]">
          @studio_nalia_silva_
        </Text>
      </View>
    </ScrollView>
  );
}
