/**
 * Cores para o app ContaMente - Sistema de Finanças
 */

const tintColorLight = '#2E7D32'; // Verde para finanças
const tintColorDark = '#4CAF50';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    // Cores específicas para finanças
    income: '#4CAF50',      // Verde para receitas
    expense: '#F44336',     // Vermelho para despesas
    card: '#F5F5F5',        // Fundo dos cards
    border: '#E0E0E0',      // Bordas
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // Cores específicas para finanças
    income: '#66BB6A',      // Verde para receitas (mais claro no dark)
    expense: '#EF5350',     // Vermelho para despesas (mais claro no dark)
    card: '#2C2C2C',        // Fundo dos cards no dark
    border: '#404040',      // Bordas no dark
  },
};
