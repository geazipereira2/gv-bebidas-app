import { useProdutos } from "@/contexts/ProdutosContext";
import { useVendas } from "@/contexts/VendasContext";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function RelatoriosScreen() {
  const { produtos } = useProdutos();
  const { vendas } = useVendas();

  const totalVendido = vendas.reduce((soma, venda) => {
    return soma + venda.total;
  }, 0);

  const quantidadeVendas = vendas.length;

  const produtosEstoqueBaixo = produtos.filter((produto) => {
    return produto.estoque <= produto.estoqueMinimo;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Relatórios</Text>

      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Total vendido</Text>
          <Text style={styles.cardValue}>R$ {totalVendido.toFixed(2)}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quantidade de vendas</Text>
          <Text style={styles.cardValue}>{quantidadeVendas}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Produtos com estoque baixo</Text>

          {produtosEstoqueBaixo.length === 0 ? (
            <Text style={styles.emptyText}>Nenhum produto com estoque baixo.</Text>
          ) : (
            produtosEstoqueBaixo.map((produto) => (
              <View key={produto.id} style={styles.produtoBaixo}>
                <Text style={styles.produtoNome}>{produto.nome}</Text>
                <Text>
                  Estoque: {produto.estoque} un | Mínimo: {produto.estoqueMinimo} un
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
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
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: "700",
  },
  emptyText: {
    color: "#666",
  },
  produtoBaixo: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  produtoNome: {
    fontWeight: "700",
    marginBottom: 4,
  },
});