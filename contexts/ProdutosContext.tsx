import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Produto = {
    id: string;
    nome: string;
    categoria: string;
    precoUnidade: number;
    precoCaixa: number;
    unidadesPorCaixa: number;
    estoque: number;
    estoqueMinimo: number;
};

type ProdutosContextData = {
    produtos: Produto[];
    adicionarProduto: (produto: Produto) => void;
    baixarEstoque: (produtoId: string, quantidade: number) => Promise<boolean>;
};

const ProdutosContext = createContext<ProdutosContextData | undefined>(undefined);

const PRODUTOS_STORAGE_KEY = "@gv-bebidas:produtos";

export function ProdutosProvider({ children }: { children: ReactNode }) { 
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    async function carregarProdutos() {
      const produtosSalvos = await AsyncStorage.getItem(PRODUTOS_STORAGE_KEY);

      if (produtosSalvos) {
        setProdutos(JSON.parse(produtosSalvos));
      }
    }

    carregarProdutos();
  }, []);

  async function adicionarProduto(produto: Produto) {
    const novaLista = [...produtos, produto];

    setProdutos(novaLista);

    await AsyncStorage.setItem(
      PRODUTOS_STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  }

  async function baixarEstoque(produtoId: string, quantidade: number) {
    const produtoEncontrado = produtos.find(
      (produto) => produto.id === produtoId
    );

    if (!produtoEncontrado) {
      return false;
    }

    if (produtoEncontrado.estoque < quantidade) {
      return false;
    }

    const novaLista = produtos.map((produto) => {
      if (produto.id === produtoId) {
        return {
          ...produto,
          estoque: produto.estoque - quantidade,
        };
      }

      return produto;
    });

    setProdutos(novaLista);

    await AsyncStorage.setItem(
      PRODUTOS_STORAGE_KEY,
      JSON.stringify(novaLista)
    );

    return true;
  }

  return (
    <ProdutosContext.Provider value={{ produtos, adicionarProduto, baixarEstoque }}>
      {children}
    </ProdutosContext.Provider>
  );
}

export function useProdutos() {
  const context = useContext(ProdutosContext);

  if (!context) {
    throw new Error("useProdutos deve ser usado dentro de ProdutosProvider");
  }

  return context;
}