import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

type Venda = {
  id: string;
  data: string;
  produtoId: string;
  produtoNome: string;
  quantidade: number;
  precoUnitario: number;
  total: number;
  formaPagamento: string;
};

type VendasContextData = {
  vendas: Venda[];
  adicionarVenda: (venda: Venda) => Promise<void>;
};

const VendasContext = createContext<VendasContextData | undefined>(undefined);

const VENDAS_STORAGE_KEY = "@gv-bebidas:vendas";

export function VendasProvider({ children }: { children: ReactNode }) {
  const [vendas, setVendas] = useState<Venda[]>([]);

  useEffect(() => {
    async function carregarVendas() {
      const vendasSalvas = await AsyncStorage.getItem(VENDAS_STORAGE_KEY);

      if (vendasSalvas) {
        setVendas(JSON.parse(vendasSalvas));
      }
    }

    carregarVendas();
  }, []);

  async function adicionarVenda(venda: Venda) {
    const novaLista = [...vendas, venda];

    setVendas(novaLista);

    await AsyncStorage.setItem(
      VENDAS_STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  }

  return (
    <VendasContext.Provider value={{ vendas, adicionarVenda }}>
      {children}
    </VendasContext.Provider>
  );
}

export function useVendas() {
  const context = useContext(VendasContext);

  if (!context) {
    throw new Error("useVendas deve ser usado dentro de VendasProvider");
  }

  return context;
}