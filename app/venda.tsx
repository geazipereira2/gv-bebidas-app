import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useProdutos } from "@/contexts/ProdutosContext";
import { useVendas } from "@/contexts/VendasContext";

export default function VendaScreen() {
  const [produtoSelecionadoId, setProdutoSelecionadoId] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [formaPagamento, setFormaPagamento] = useState("");

  const { produtos, baixarEstoque } = useProdutos();
  const { adicionarVenda } = useVendas();

  const produtoSelecionado = produtos.find(
    (produto) => produto.id === produtoSelecionadoId
  );

  const quantidadeNumero = Number(quantidade);
  const total = produtoSelecionado
    ? produtoSelecionado.precoUnidade * quantidadeNumero
    : 0;

  async function finalizarVenda() {
    if (!produtoSelecionado) {
      Alert.alert("Erro", "Selecione um produto.");
      return;
    }

    if (!quantidadeNumero || quantidadeNumero <= 0) {
      Alert.alert("Erro", "Informe uma quantidade válida.");
      return;
    }

    if (!formaPagamento.trim()) {
      Alert.alert("Erro", "Informe a forma de pagamento.");
      return;
    }

    const estoqueBaixado = await baixarEstoque(
      produtoSelecionado.id,
      quantidadeNumero
    );

    if (!estoqueBaixado) {
      Alert.alert("Erro", "Estoque insuficiente.");
      return;
    }

    await adicionarVenda({
      id: String(Date.now()),
      data: new Date().toISOString(),
      produtoId: produtoSelecionado.id,
      produtoNome: produtoSelecionado.nome,
      quantidade: quantidadeNumero,
      precoUnitario: produtoSelecionado.precoUnidade,
      total,
      formaPagamento,
    });

    Alert.alert("Sucesso", "Venda registrada.");

    setProdutoSelecionadoId("");
    setQuantidade("");
    setFormaPagamento("");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={styles.container}>
          <Text style={styles.sectionTitle}>Selecionar produto</Text>

          <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} keyboardShouldPersistTaps="handled">
            {produtos.map((produto) => (
              <Pressable
                key={produto.id}
                style={styles.produtoCard}
                onPress={() => setProdutoSelecionadoId(produto.id)}
              >
                <Text>{produto.nome}</Text>
                <Text>Preço: R$ {produto.precoUnidade}</Text>
                <Text>Estoque: {produto.estoque}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Text style={styles.sectionTitle}>Venda</Text>

          <Text>
            Produto selecionado: {produtoSelecionado ? produtoSelecionado.nome : "Nenhum"}
          </Text>

          <TextInput
            placeholder="Quantidade"
            value={quantidade}
            onChangeText={setQuantidade}
            keyboardType="numeric"
            style={styles.input}
          />

          <TextInput
            placeholder="Forma de pagamento (Pix, Dinheiro, Débito...)"
            value={formaPagamento}
            onChangeText={setFormaPagamento}
            style={styles.input}
          />

          <Text>Total: R$ {total.toFixed(2)}</Text>


        </View>

          <View style={styles.footer}>
            <Pressable style={styles.botaoFinalizar} onPress={finalizarVenda}>
              <Text style={styles.textoBotao}>Finalizar venda</Text>
            </Pressable>
          </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 16,
  },
  produtoCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  keyboardView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    backgroundColor: "#fff",
  },
  botaoFinalizar: {
    backgroundColor: "#222",
    marginBottom: 24,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});