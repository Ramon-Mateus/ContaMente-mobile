import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ScrollView, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">ContaMente</ThemedText>
        <ThemedText type="subtitle">Seu controle financeiro pessoal</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Resumo Financeiro</ThemedText>
        <ThemedText>Aqui você verá o resumo das suas finanças</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Últimas Transações</ThemedText>
        <ThemedText>Lista das transações recentes aparecerá aqui</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titleContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  section: {
    marginVertical: 16,
    padding: 16,
    borderRadius: 8,
  },
});
