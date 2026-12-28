import { Text, View } from "react-native";

import { NOME_STUDIO, SLOGAN_STUDIO } from "../constants/studio";

type CabecalhoStudioProps = {
  tamanho?: "grande" | "normal";
};

export function CabecalhoStudio({ tamanho = "normal" }: CabecalhoStudioProps) {
  const grande = tamanho === "grande";

  return (
    <View className={`${grande ? "mb-10" : "mb-8"} items-center`}>
      <Text
        className={`${grande ? "text-5xl" : "text-4xl"} font-semibold text-primary`}
      >
        NS
      </Text>
      <Text
        className={`mt-2 ${grande ? "text-2xl" : "text-xl"} font-semibold text-foreground`}
      >
        {NOME_STUDIO}
      </Text>
      <Text className="mt-2 text-sm text-muted">{SLOGAN_STUDIO}</Text>
    </View>
  );
}
