import { useProdutos } from "@/contexts/ProdutosContext";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function EstoqueScreen() {
  const { produtos } = useProdutos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estoque</Text>

      {produtos.length === 0 ? (
        <Text style={styles.emptyText}>Nenhum produto cadastrado.</Text>
      ) : (
        <ScrollView>
          {produtos.map((produto) => {
            const estoqueBaixo = produto.estoque <= produto.estoqueMinimo;

            return (
              <View key={produto.id} style={styles.card}>
                <Text style={styles.nome}>{produto.nome}</Text>
                <Text>Categoria: {produto.categoria}</Text>
                <Text>Estoque atual: {produto.estoque} un</Text>
                <Text>Estoque mínimo: {produto.estoqueMinimo} un</Text>
                <Text style={styles.status}>
                  Status: {estoqueBaixo ? "Estoque baixo" : "Estoque OK"}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
  card: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 12,
  },
  nome: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  status: {
    marginTop: 8,
    fontWeight: "700",
  },
});