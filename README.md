# Studio Nalia Silva

App de agendamento do Studio Nalia Silva, feito com Expo, React Native,
TypeScript, Expo Router e NativeWind.

A cliente escolhe um serviço na tela inicial, preenche nome, WhatsApp,
data e período, e a solicitação é enviada para o WhatsApp do Studio com
a mensagem já montada.

## Como rodar

```bash
npm install
npx expo start
```

Depois, escaneie o QR Code com o Expo Go ou rode em um emulador.

## Configuração

Antes de publicar, troque o número em `src/constants/studio.ts` pelo
WhatsApp real do Studio, só com números, DDI e DDD
(exemplo: `5534999999999`).

## Estrutura

- `src/app/index.tsx` — tela inicial com os serviços
- `src/app/agendamento.tsx` — formulário de agendamento
- `src/data/servicos.ts` — lista de serviços exibidos
- `src/constants/studio.ts` — nome, Instagram e WhatsApp do Studio
- `assets/services/` — imagens dos serviços
