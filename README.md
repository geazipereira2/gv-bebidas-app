# GV Bebidas & Co. — App de Controle de Vendas e Estoque

Aplicativo mobile desenvolvido em React Native com Expo para controle simples de produtos, vendas, estoque, histórico e relatórios de um depósito de bebidas em fase de implantação.

## Objetivo

O objetivo do projeto é criar um MVP funcional para auxiliar no registro de vendas e no controle de estoque de um pequeno depósito de bebidas, permitindo maior organização operacional e melhor acompanhamento das movimentações do negócio.

## Funcionalidades

- Cadastro de produtos
- Listagem de produtos cadastrados
- Controle de estoque
- Baixa automática de estoque ao registrar uma venda
- Registro de vendas
- Histórico de vendas
- Relatórios simples:
  - total vendido
  - quantidade de vendas
  - produtos com estoque baixo
- Persistência local dos dados com AsyncStorage

## Tecnologias utilizadas

- React Native
- Expo
- Expo Router
- TypeScript
- AsyncStorage

## Estrutura principal

```text
app/
  index.tsx
  produtos.tsx
  produto-form.tsx
  venda.tsx
  estoque.tsx
  historico.tsx
  relatorios.tsx

contexts/
  ProdutosContext.tsx
  VendasContext.tsx

docs/
  evidencias/
```

## Como executar o projeto

1. Clone o repositório:

```bash
git clone LINK_DO_REPOSITORIO
```

2. Acesse a pasta do projeto:

```bash
cd gv-bebidas-app
```

3. Instale as dependências:

```bash
npm install
```

4. Execute o projeto:

```bash
npx expo start
```

5. Abra no celular usando o aplicativo Expo Go.

## Evidências

As evidências do desenvolvimento e funcionamento do aplicativo estão disponíveis na pasta:

```text
docs/evidencias/
```

Essa pasta contém capturas de tela das principais telas do sistema e um vídeo demonstrativo do fluxo de uso.

## Fluxo demonstrado

O MVP permite demonstrar o seguinte fluxo:

1. Cadastro de produto
2. Visualização do produto cadastrado
3. Registro de venda
4. Baixa automática no estoque
5. Consulta do histórico de vendas
6. Visualização de relatórios simples

## Limitações do MVP

Esta versão foi desenvolvida com foco na entrega acadêmica e validação do fluxo principal. Algumas funcionalidades ficaram previstas como melhorias futuras:

- Edição de produtos
- Exclusão de produtos
- Venda com múltiplos produtos no mesmo carrinho
- Descontos por item ou por venda
- Venda por caixa
- Relatórios avançados
- Autenticação de usuários
- Integração com meios de pagamento

## Autor

Projeto desenvolvido como atividade de extensão do curso de Análise e Desenvolvimento de Sistemas.

Autor: Geazi dos Santos Pereira