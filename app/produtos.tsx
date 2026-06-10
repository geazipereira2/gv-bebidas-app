import { StyleSheet, ScrollView, Text, View, Pressable } from "react-native";
import { router } from "expo-router";
import { useProdutos } from "@/contexts/ProdutosContext";

export default function ProdutosScreen() {
  const { produtos } = useProdutos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Produtos</Text>

      <Pressable
        style={styles.botaoNovo}
        onPress={() => router.push("/produto-form")}
      >
        <Text style={styles.textoBotaoNovo}>+ Novo Produto</Text>
      </Pressable>
      
      {produtos.length === 0 ? (
        <Text style={styles.emptyText}>Nenhum produto cadastrado.</Text>
      ) : (
        <ScrollView>
          {produtos.map((produto) => {    
            const estoqueBaixo = produto.estoque <=produto.estoqueMinimo;

          return (
            <View key={produto.id} style={styles.card}>
              <Text style={styles.nome}>{produto.nome}</Text>
              <Text style={styles.categoria}>Categoria: {produto.categoria}</Text>

                <View style={styles.linha}>
                  <Text>Un: R$ {produto.precoUnidade}</Text>
                  <Text>Cx: R$ {produto.precoCaixa}</Text>
                </View>

              <Text>Estoque: {produto.estoque}un</Text>
              <Text>{estoqueBaixo ? "Estoque baixo" : "Estoque OK"}</Text>
              <Pressable 
                style={styles.botaoEditar}
                onPress={() => console.log("Editar produto", produto.id)}
              >
                <Text style={styles.textoBotaoEditar}>Editar</Text>
              </Pressable>
            </View>
            )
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
    fontWeight: "bold",
    marginBottom: 24,

  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  nome: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  categoria: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  botaoEditar: {
    marginTop: 12,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#222",
    alignItems: "center",
  },
  textoBotaoEditar: {
    color: "#fff",
    fontWeight: "600",
  },
  botaoNovo: {
    backgroundColor: "#222",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 16,
  },
  textoBotaoNovo: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});