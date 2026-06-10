import { useState } from "react";
import { KeyboardAvoidingView ,StyleSheet, Pressable, Text, TextInput, View, ScrollView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useProdutos } from "@/contexts/ProdutosContext";

export default function ProdutoFormScreen() {
    const [nome, setNome] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precoUnidade, setPrecoUnidade] = useState("");
    const [precoCaixa, setPrecoCaixa] = useState("");
    const [unidadesPorCaixa, setUnidadesPorCaixa] = useState("");
    const [estoque, setEstoque] = useState("");
    const [estoqueMinimo, setEstoqueMinimo] = useState("");

    const { adicionarProduto } = useProdutos();

    function salvarProduto() {
        const novoProduto = {
        id: String(Date.now()),
        nome,
        categoria,
        precoUnidade: Number(precoUnidade.replace(",", ".")),
        precoCaixa: Number(precoCaixa.replace(",", ".")),
        unidadesPorCaixa: Number(unidadesPorCaixa),
        estoque: Number(estoque),
        estoqueMinimo: Number(estoqueMinimo),
      };
      
      adicionarProduto(novoProduto);

      router.back();
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
                    <Text style={styles.title}>Novo Produto</Text>

                    <ScrollView style={styles.formScroll} contentContainerStyle={styles.formContent} keyboardShouldPersistTaps="handled">
                        <Text style={styles.label}>Nome</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Heineken Long Neck"
                            value={nome}
                            onChangeText={setNome}
                        />

                        <Text style={styles.label}>Categoria</Text>
                        <TextInput 
                            style={styles.input}
                            placeholder="Ex: Cerveja"
                            value={categoria}
                            onChangeText={setCategoria}
                        />

                        <Text style={styles.label}>Preço da Unidade</Text>
                        <TextInput 
                            style={styles.input}
                            placeholder="Ex: R$ 2,99"
                            value={precoUnidade}
                            onChangeText={setPrecoUnidade}
                        />

                        <Text style={styles.label}>Preço da Caixa</Text>
                        <TextInput 
                            style={styles.input}
                            placeholder="Ex: R$ 35,88"
                            value={precoCaixa}
                            onChangeText={setPrecoCaixa}
                        />

                        <Text style={styles.label}>Unidades por Caixa</Text>
                        <TextInput 
                            style={styles.input}
                            placeholder="Ex: 12un"
                            value={unidadesPorCaixa}
                            onChangeText={setUnidadesPorCaixa}
                        />

                        <Text style={styles.label}>Estoque</Text>
                        <TextInput 
                            style={styles.input}
                            placeholder="Ex: 120 caixas"
                            value={estoque}
                            onChangeText={setEstoque}
                        />

                        <Text style={styles.label}>Estoque Mínimo</Text>
                        <TextInput 
                            style={styles.input}
                            placeholder="Ex: 30 caixas"
                            value={estoqueMinimo}
                            onChangeText={setEstoqueMinimo}
                        />
                    </ScrollView>

                    <View style={styles.footer}>
                      <Pressable style={styles.botaoSalvar} onPress={salvarProduto}>
                          <Text style={styles.textoBotaoSalvar}>Salvar Produto</Text>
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
  formScroll: {
    flex: 1,
  },
  formContent: {
    paddingBottom: 32,
  },
  footer: {
    paddingTop: 12,
    paddingBottom: 32,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  botaoSalvar: {
    backgroundColor: "#222",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  textoBotaoSalvar: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});