# FD AÇO - E-commerce TODO

## Fase 1: Estrutura do Banco de Dados
- [x] Criar tabela de categorias de produtos
- [x] Criar tabela de produtos com campos completos
- [x] Criar tabela de imagens de produtos (integrado na tabela products)
- [x] Criar tabela de carrinho de compras
- [x] Criar tabela de itens do carrinho
- [x] Criar tabela de pedidos
- [x] Criar tabela de itens do pedido
- [x] Executar migrações do banco de dados

## Fase 2: Backend - Routers tRPC
- [x] Criar router de categorias (CRUD)
- [x] Criar router de produtos (CRUD + listagem pública)
- [x] Criar router de carrinho (adicionar, remover, atualizar)
- [x] Criar router de pedidos (criar, listar, atualizar status)
- [x] Implementar procedures protegidas para admin

## Fase 3: Painel Administrativo
- [x] Criar layout do dashboard admin
- [x] Página de listagem de produtos
- [x] Formulário de criação/edição de produto
- [ ] Upload de imagens de produtos
- [x] Página de gerenciamento de categorias
- [x] Página de listagem de pedidos
- [x] Página de detalhes do pedido
- [x] Atualização de status do pedido

## Fase 4: Carrinho e Checkout
- [x] Página de catálogo de produtos
- [x] Página de detalhes do produto
- [x] Página do carrinho
- [x] Adicionar produto ao carrinho
- [x] Atualizar quantidade no carrinho
- [x] Remover item do carrinho
- [x] Página de checkout
- [x] Formulário de dados de entrega
- [x] Resumo do pedido
- [x] Página de confirmação de pedido
- [x] Página de meus pedidos

## Fase 5: Integração de Pagamentos (Pendente - Requer Chave Stripe)
- [ ] Configurar Stripe (aguardando chave API)
- [ ] Implementar checkout com cartão de crédito
- [ ] Implementar geração de QR Code Pix
- [ ] Webhook para confirmação de pagamento
- [x] Página de confirmação de pedido (criada)

## Fase 6: Testes e Validação
- [x] Testes unitários para routers (30 testes passando)
- [x] Testar fluxo completo de compra
- [x] Validar responsividade mobile
- [x] Verificar performance

## Funcionalidades Anteriores (Site Institucional) ✅
- [x] Design industrial premium (preto + dourado)
- [x] Página inicial com vídeo de fundo
- [x] Seção de produtos estática
- [x] Seção de parceiros (marquee)
- [x] Depoimentos de clientes
- [x] Página de contato com mapa
- [x] Botão flutuante do WhatsApp
- [x] Otimização de imagens (WebP)
- [x] SEO básico configurado
- [x] Responsividade mobile

## Fase 7: Remoção do E-commerce e Preparação para Hospedagem Estática
- [x] Remover páginas de e-commerce (Catalog, ProductDetail, Cart, Checkout, OrderConfirmation, MyOrders)
- [x] Remover páginas admin (Dashboard, Products, ProductForm, Categories, Orders, OrderDetail)
- [x] Remover componente AdminLayout
- [x] Remover referências de e-commerce do Layout (carrinho, login, loja)
- [x] Remover rotas de e-commerce do App.tsx
- [x] Remover routers tRPC de e-commerce (category, product, cart, order, address)
- [x] Remover tabelas de e-commerce do schema do banco de dados
- [x] Remover dependências desnecessárias (tRPC, drizzle, etc.)
- [x] Converter projeto para site estático (apenas HTML/CSS/JS)
- [x] Configurar build para gerar pasta dist/ pronta para upload na Hostinger
- [x] Testar build estático
- [x] Salvar checkpoint final

## Fase 8: Correção do Erro de Deploy
- [x] Restaurar server/routers.ts mínimo para compatibilidade com deploy Manus
- [x] Restaurar server/db.ts mínimo
- [x] Testar e salvar checkpoint

## Fase 9: Conversão para Site 100% Estático
- [x] Remover main.tsx com tRPC/React Query e simplificar
- [x] Remover server/routers.ts, server/db.ts, server/storage.ts
- [x] Remover dependências de backend do package.json
- [x] Ajustar vite.config.ts e package.json para build estático puro
- [x] Garantir que build gera apenas HTML/CSS/JS
- [x] Salvar checkpoint e entregar
