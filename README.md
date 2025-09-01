# ContaMente Mobile 📱💰

Sistema de controle financeiro pessoal desenvolvido em React Native com Expo.

## Sobre o Projeto

ContaMente é um aplicativo mobile para gerenciamento de finanças pessoais, permitindo controlar receitas, despesas e acompanhar o saldo de forma simples e intuitiva.

### Funcionalidades

- ✅ Dashboard com resumo financeiro
- ✅ Listagem de transações
- ✅ Categorização de receitas e despesas
- ✅ Suporte a tema claro e escuro
- 🔄 Integração com API .NET (em desenvolvimento)

## Como Executar

1. Instale as dependências

   ```bash
   npm install
   ```

2. Inicie o aplicativo

   ```bash
   npx expo start
   ```

3. Execute no dispositivo de sua escolha:
   - **Android**: Pressione `a` no terminal ou use o Expo Go
   - **iOS**: Pressione `i` no terminal ou use o Expo Go
   - **Web**: Pressione `w` no terminal

## Estrutura do Projeto

```
├── app/                 # Telas do aplicativo (file-based routing)
├── components/          # Componentes reutilizáveis
├── constants/           # Constantes (cores, configurações)
├── hooks/              # Custom hooks
├── services/           # Serviços de API
├── types/              # Definições de tipos TypeScript
├── utils/              # Funções utilitárias
└── assets/             # Imagens, fontes e outros recursos
```

## Integração com API

O projeto está preparado para integração com uma API .NET. Configure a URL da API no arquivo `services/api.ts`:

```typescript
const API_BASE_URL = 'https://sua-api.com/api';
```

## Tecnologias Utilizadas

- **React Native** + **Expo**
- **TypeScript**
- **Expo Router** (File-based routing)
- **Expo Vector Icons**

## Próximos Passos

- [ ] Implementar telas de adicionar/editar transações
- [ ] Adicionar gráficos de relatórios
- [ ] Implementar autenticação
- [ ] Configurar notificações push
- [ ] Adicionar sincronização offline
