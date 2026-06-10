import { Stack } from "expo-router";
import { ProdutosProvider } from "@/contexts/ProdutosContext";
import { VendasProvider } from "@/contexts/VendasContext";

export default function RootLayout() {
  return (
    <ProdutosProvider>
      <VendasProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: "GV Bebidas" }} />
          <Stack.Screen name="venda" options={{ title: "Nova Venda" }} />
          <Stack.Screen name="produtos" options={{ title: "Produtos" }} />
          <Stack.Screen name="produto-form" options={{ title: "Novo Produto" }} />
          <Stack.Screen name="estoque" options={{ title: "Estoque" }} />
          <Stack.Screen name="historico" options={{ title: "Histórico" }} />
          <Stack.Screen name="relatorios" options={{ title: "Relatórios" }} />
        </Stack>
      </VendasProvider>
    </ProdutosProvider>
  );
}