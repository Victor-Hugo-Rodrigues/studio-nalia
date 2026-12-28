import { useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

type CampoDataProps = {
  label: string;
  valor: Date | null;
  onChange: (data: Date) => void;
};

export function formatarData(data: Date) {
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  return `${dia}/${mes}/${data.getFullYear()}`;
}

export function CampoData({ label, valor, onChange }: CampoDataProps) {
  const [aberto, setAberto] = useState(false);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  function handleChange(event: DateTimePickerEvent, data?: Date) {
    if (Platform.OS !== "ios") setAberto(false);
    if (event.type === "set" && data) onChange(data);
  }

  return (
    <View className="mt-5">
      <Text className="mb-2 font-semibold text-secondary">{label}</Text>
      <Pressable
        onPress={() => setAberto(true)}
        accessibilityRole="button"
        accessibilityLabel={
          valor
            ? `${label}: ${formatarData(valor)}. Toque para alterar`
            : `${label}. Toque para escolher no calendário`
        }
        className="rounded-xl border border-border bg-white px-4 py-4"
      >
        <Text className={valor ? "text-foreground" : "text-[#767676]"}>
          {valor ? formatarData(valor) : "Toque para escolher a data"}
        </Text>
      </Pressable>

      {aberto && (
        <DateTimePicker
          value={valor ?? hoje}
          mode="date"
          minimumDate={hoje}
          onChange={handleChange}
          locale="pt-BR"
        />
      )}
    </View>
  );
}
