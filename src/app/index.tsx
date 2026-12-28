import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { servicos } from "../data/servicos";
import {
  INSTAGRAM_STUDIO,
  NOME_STUDIO,
  SLOGAN_STUDIO,
} from "../constants/studio";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="px-6 pb-12 pt-14">
        <View className="mb-10 items-center">
          <Text className="text-5xl font-semibold text-primary">NS</Text>
          <Text className="mt-2 text-2xl font-semibold text-foreground">
            {NOME_STUDIO}
          </Text>
          <Text className="mt-2 text-sm text-muted">{SLOGAN_STUDIO}</Text>
        </View>

        <Text className="text-3xl font-bold text-foreground">
          Nossos serviços
        </Text>
        <Text className="mt-2 text-base text-muted">
          Escolha um serviço para solicitar seu horário.
        </Text>

        <View className="mt-7 gap-4">
          {servicos.map((servico) => (
            <Pressable
              key={servico.id}
              accessibilityRole="button"
              accessibilityLabel={`Agendar ${servico.nome}`}
              onPress={() =>
                router.push({
                  pathname: "/agendamento",
                  params: { servico: servico.nome },
                })
              }
              className="flex-row items-center rounded-2xl border border-border bg-white p-4"
            >
              <Image
                source={servico.imagem}
                accessibilityIgnoresInvertColors
                className="h-16 w-16 rounded-xl"
                resizeMode="cover"
              />
              <View className="ml-4 flex-1">
                <Text className="text-lg font-semibold text-secondary">
                  {servico.nome}
                </Text>
                <Text className="mt-1 text-sm text-muted">
                  {servico.descricao}
                </Text>
              </View>
              <Text className="text-xl text-primary">›</Text>
            </Pressable>
          ))}
        </View>

        <Text className="mt-10 text-center text-xs text-muted">
          {INSTAGRAM_STUDIO}
        </Text>
      </View>
    </ScrollView>
  );
}
