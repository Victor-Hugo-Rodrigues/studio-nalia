import { useEffect, useState } from "react";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { CabecalhoStudio } from "../components/CabecalhoStudio";
import { CampoFormulario } from "../components/CampoFormulario";
import {
  INSTAGRAM_STUDIO,
  NOME_STUDIO,
  WHATSAPP_STUDIO,
} from "../constants/studio";
import { mascararTelefone } from "../utils/mascaras";
import { horariosPorPeriodo, type Periodo } from "../data/horarios";
import { CampoData, formatarData } from "../components/CampoData";

const periods = Object.keys(horariosPorPeriodo) as Periodo[];

export default function AgendamentoScreen() {
  const router = useRouter();
  const { servico } = useLocalSearchParams<{ servico?: string }>();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [data, setData] = useState<Date | null>(null);
  const [periodo, setPeriodo] = useState<Periodo | "">("");
  const [horario, setHorario] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [erro, setErro] = useState("");

  // Recupera nome e WhatsApp salvos no aparelho para não preencher de novo.
  useEffect(() => {
    AsyncStorage.getItem("@studio-nalia:cliente")
      .then((salvo) => {
        if (!salvo) return;
        const cliente = JSON.parse(salvo) as { nome?: string; telefone?: string };
        if (cliente.nome) setNome(cliente.nome);
        if (cliente.telefone) setTelefone(cliente.telefone);
      })
      .catch(() => {});
  }, []);

  async function handleSubmit() {
    setErro("");

    if (nome.trim().split(/\s+/).length < 2) {
      setErro("Informe seu nome completo.");
      return;
    }

    const telefoneLimpo = telefone.replace(/\D/g, "");
    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
      setErro("Informe um número de WhatsApp válido, com DDD.");
      return;
    }

    if (!data) {
      setErro("Escolha a data desejada.");
      return;
    }

    if (!periodo) {
      setErro("Selecione o período desejado.");
      return;
    }

    if (!horario) {
      setErro("Selecione o horário preferido.");
      return;
    }

    if (!/^\d{12,13}$/.test(WHATSAPP_STUDIO)) {
      setErro(
        "O WhatsApp do Studio ainda não foi configurado no app. Avise a equipe pelo Instagram " +
          INSTAGRAM_STUDIO +
          ".",
      );
      return;
    }

    const mensagem = [
      `Olá, ${NOME_STUDIO}! Quero solicitar um agendamento.`,
      "",
      `Serviço: ${servico || "Não informado"}`,
      `Nome: ${nome.trim()}`,
      `WhatsApp: ${telefone}`,
      `Data desejada: ${formatarData(data)}`,
      `Período: ${periodo}`,
      `Horário preferido: ${horario}`,
      observacoes.trim() ? `Observações: ${observacoes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_STUDIO}?text=${encodeURIComponent(mensagem)}`;

    // Salva os dados no aparelho para o próximo agendamento.
    AsyncStorage.setItem(
      "@studio-nalia:cliente",
      JSON.stringify({ nome: nome.trim(), telefone }),
    ).catch(() => {});

    try {
      await Linking.openURL(url);
    } catch {
      setErro("Não foi possível abrir o WhatsApp. Tente novamente.");
    }
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      keyboardShouldPersistTaps="handled"
    >
      <View className="px-6 pb-12 pt-14">
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar para os serviços"
          hitSlop={12}
          className="mb-8 self-start"
        >
          <Text className="text-base font-medium text-[#9A7953]">← Voltar</Text>
        </Pressable>

        <CabecalhoStudio />

        <Text className="text-3xl font-bold text-foreground">Seus dados</Text>
        <Text className="mt-2 text-base text-muted">
          Preencha as informações para solicitar seu horário pelo WhatsApp.
        </Text>

        <View className="mt-7 rounded-2xl border border-primary bg-[#F5EBDD] p-4">
          <Text className="text-sm text-muted">Serviço selecionado</Text>
          <Text className="mt-1 text-base font-semibold text-secondary">
            {servico || "Nenhum serviço informado"}
          </Text>
        </View>

        <CampoFormulario
          label="Nome completo"
          espacamento="primeiro"
          value={nome}
          onChangeText={setNome}
          placeholder="Digite seu nome"
          autoCapitalize="words"
          autoComplete="name"
        />

        <CampoFormulario
          label="WhatsApp"
          value={telefone}
          onChangeText={(valor) => setTelefone(mascararTelefone(valor))}
          placeholder="(34) 99999-9999"
          keyboardType="phone-pad"
          autoComplete="tel"
          accessibilityLabel="WhatsApp com DDD"
        />

        <CampoData label="Data desejada" valor={data} onChange={setData} />

        <Text className="mb-3 mt-5 font-semibold text-secondary">
          Período preferido
        </Text>
        <View className="flex-row gap-2">
          {periods.map((item) => {
            const selected = periodo === item;
            return (
              <Pressable
                key={item}
                onPress={() => { setPeriodo(item); setHorario(""); }}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`Período ${item}`}
                className={`flex-1 items-center rounded-xl border py-4 ${
                  selected
                    ? "border-primary bg-[#F5EBDD]"
                    : "border-border bg-white"
                }`}
              >
                <Text className="font-medium text-secondary">{item}</Text>
              </Pressable>
            );
          })}
        </View>

        {periodo !== "" && (
          <>
            <Text className="mb-3 mt-5 font-semibold text-secondary">
              Horário preferido
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {horariosPorPeriodo[periodo].map((item) => {
                const selected = horario === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setHorario(item)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    accessibilityLabel={`Horário ${item}`}
                    className={`rounded-xl border px-4 py-3 ${
                      selected
                        ? "border-primary bg-[#F5EBDD]"
                        : "border-border bg-white"
                    }`}
                  >
                    <Text className="font-medium text-secondary">{item}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text className="mt-3 text-xs text-muted">
              O horário é uma preferência. A confirmação é feita pelo Studio.
            </Text>
          </>
        )}

        <CampoFormulario
          label="Observações (opcional)"
          value={observacoes}
          onChangeText={setObservacoes}
          placeholder="Conte algo que precisamos saber..."
          multiline
          textAlignVertical="top"
        />

        {erro !== "" && (
          <View
            accessibilityLiveRegion="polite"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <Text className="text-sm font-medium text-red-700">{erro}</Text>
          </View>
        )}

        <Pressable
          onPress={handleSubmit}
          accessibilityRole="button"
          accessibilityLabel="Solicitar agendamento pelo WhatsApp"
          className="mt-8 items-center rounded-2xl bg-[#8A6D45] py-4"
        >
          <Text className="font-semibold text-white">
            Solicitar pelo WhatsApp
          </Text>
        </Pressable>

        <Text className="mt-5 text-center text-xs text-muted">
          Seu horário será confirmado após análise do Studio.
        </Text>
        <Text className="mt-3 text-center text-xs text-muted">
          {INSTAGRAM_STUDIO}
        </Text>
      </View>
    </ScrollView>
  );
}
