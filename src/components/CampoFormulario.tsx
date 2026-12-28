import { Text, TextInput, View, type TextInputProps } from "react-native";

type CampoFormularioProps = TextInputProps & {
  label: string;
  espacamento?: "normal" | "primeiro";
};

export function CampoFormulario({
  label,
  espacamento = "normal",
  multiline,
  ...props
}: CampoFormularioProps) {
  return (
    <View className={espacamento === "primeiro" ? "mt-7" : "mt-5"}>
      <Text className="mb-2 font-semibold text-secondary">{label}</Text>
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor="#767676"
        accessibilityLabel={props.accessibilityLabel ?? label}
        className={`rounded-xl border border-border bg-white px-4 py-4 text-foreground ${
          multiline ? "min-h-28" : ""
        }`}
      />
    </View>
  );
}
