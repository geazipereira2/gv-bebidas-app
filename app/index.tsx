import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>GV Bebidas & Co.</Text>

      <Link href="/venda" style={styles.button}>Nova Venda</Link>
      <Link href="/produtos" style={styles.button}>Produtos</Link>
      <Link href="/estoque" style={styles.button}>Estoque</Link>
      <Link href="/historico" style={styles.button}>Histórico</Link>
      <Link href="/relatorios" style={styles.button}>Relatórios</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  button: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: "#222",
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
});