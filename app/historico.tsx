import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useVendas } from "@/contexts/VendasContext";

export default function HistoricoScreen() {
  const { vendas } = useVendas();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico de Vendas</Text>

      {vendas.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma venda registrada.</Text>
      ) : (
        <ScrollView>
          {vendas.map((venda) => (
            <View key={venda.id} style={styles.card}>
              <Text style={styles.produto}>{venda.produtoNome}</Text>
              <Text>Quantidade: {venda.quantidade}</Text>
              <Text>Preço unitário: R$ {venda.precoUnitario.toFixed(2)}</Text>
              <Text>Total: R$ {venda.total.toFixed(2)}</Text>
              <Text>Pagamento: {venda.formaPagamento}</Text>
              <Text>Data: {new Date(venda.data).toLocaleString("pt-BR")}</Text>
            </View>
          ))}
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
  produto: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
});