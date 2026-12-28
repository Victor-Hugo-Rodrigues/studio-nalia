// Horários de exemplo: ajuste para os horários reais do Studio.
export const horariosPorPeriodo = {
  Manhã: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00"],
  Tarde: [
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
  ],
  Noite: ["18:00", "18:30", "19:00", "19:30", "20:00"],
} as const;

export type Periodo = keyof typeof horariosPorPeriodo;
