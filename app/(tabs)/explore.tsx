import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ScrollView, StyleSheet } from 'react-native';

export default function TransactionsScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Transações</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Filtros</ThemedText>
        <ThemedText>Aqui você poderá filtrar suas transações por data, categoria, etc.</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Lista de Transações</ThemedText>
        <ThemedText>Aqui aparecerá a lista completa de suas transações financeiras</ThemedText>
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
