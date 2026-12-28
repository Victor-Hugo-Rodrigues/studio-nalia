import { useState } from "react";
import { View, Text, TextInput, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

const periods = ["Manhã", "Tarde", "Noite"];

export default function AgendamentoScreen() {
  const router = useRouter();
  const { servico } = useLocalSearchParams<{ servico: string }>();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [data, setData] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [observacoes, setObservacoes] = useState("");

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: "#FAF7F2" }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="px-6 pb-12 pt-14">
        {/* Cabeçalho */}
        <Pressable onPress={() => router.back()} className="mb-8">
          <Text className="text-base font-medium text-[#9A7953]">← Voltar</Text>
        </Pressable>

        <View className="mb-8 items-center">
          <Text className="text-4xl font-semibold text-[#C9A87C]">NS</Text>
          <Text className="mt-2 text-xl font-semibold text-[#1A1A1A]">
            Studio Nalia Silva
          </Text>
        </View>

        <Text className="text-3xl font-bold text-[#1A1A1A]">Seus dados</Text>
        <Text className="mt-2 text-base text-[#6B6B6B]">
          Preencha as informações para solicitar seu horário.
        </Text>

        {/* Serviço escolhido */}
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
          className="rounded-xl border border-[#EDE6DC] bg-white px-4 py-4 text-[#1A1A1A]"
        />

        {/* Telefone */}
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
                className={`flex-1 items-center rounded-xl border py-4 ${
                  selected
                    ? "border-[#C9A87C] bg-[#F5EBDD]"
                    : "border-[#EDE6DC] bg-white"
                }`}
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

        {/* Botão */}
        <Pressable
          onPress={() => {
            console.log({
              servico,
              nome,
              telefone,
              data,
              periodo,
              observacoes,
            });
          }}
          className="mt-8 items-center rounded-2xl bg-[#C9A87C] py-4"
        >
          <Text className="font-semibold text-white">
            Solicitar agendamento
          </Text>
        </Pressable>

        <Text className="mt-5 text-center text-xs text-[#6B6B6B]">
          Seu horário será confirmado após análise do Studio.
        </Text>
      </View>
    </ScrollView>
  );
}
