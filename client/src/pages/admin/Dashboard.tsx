import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Package, FolderTree, ShoppingCart, DollarSign, TrendingUp, Clock } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const { data: productsData } = trpc.product.listAll.useQuery({});
  const { data: categoriesData } = trpc.category.listAll.useQuery();
  const { data: ordersData } = trpc.order.listAll.useQuery({});

  const totalProducts = productsData?.total ?? 0;
  const totalCategories = categoriesData?.length ?? 0;
  const totalOrders = ordersData?.total ?? 0;
  
  // Calculate revenue from paid orders
  const paidOrders = ordersData?.orders.filter(o => 
    o.paymentStatus === 'approved' || o.status === 'paid' || o.status === 'delivered'
  ) ?? [];
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalInCents, 0);

  // Pending orders
  const pendingOrders = ordersData?.orders.filter(o => o.status === 'pending') ?? [];

  // Format currency
  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-zinc-400 mt-1">Visão geral do seu e-commerce</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-zinc-800/50 border-zinc-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">
                Produtos
              </CardTitle>
              <Package className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{totalProducts}</div>
              <p className="text-xs text-zinc-500 mt-1">
                produtos cadastrados
              </p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">
                Categorias
              </CardTitle>
              <FolderTree className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{totalCategories}</div>
              <p className="text-xs text-zinc-500 mt-1">
                categorias ativas
              </p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">
                Pedidos
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{totalOrders}</div>
              <p className="text-xs text-zinc-500 mt-1">
                pedidos realizados
              </p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">
                Receita Total
              </CardTitle>
              <DollarSign className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{formatCurrency(totalRevenue)}</div>
              <p className="text-xs text-zinc-500 mt-1">
                em vendas confirmadas
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Recent Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card className="bg-zinc-800/50 border-zinc-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Ações Rápidas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/admin/produtos/novo">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-700/50 hover:bg-zinc-700 transition-colors cursor-pointer">
                  <Package className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-white font-medium">Adicionar Produto</p>
                    <p className="text-xs text-zinc-400">Cadastre um novo produto no catálogo</p>
                  </div>
                </div>
              </Link>
              <Link href="/admin/categorias">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-700/50 hover:bg-zinc-700 transition-colors cursor-pointer">
                  <FolderTree className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-white font-medium">Gerenciar Categorias</p>
                    <p className="text-xs text-zinc-400">Organize seus produtos em categorias</p>
                  </div>
                </div>
              </Link>
              <Link href="/admin/pedidos">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-700/50 hover:bg-zinc-700 transition-colors cursor-pointer">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-white font-medium">Ver Pedidos</p>
                    <p className="text-xs text-zinc-400">Acompanhe e gerencie os pedidos</p>
                  </div>
                </div>
              </Link>
            </CardContent>
          </Card>

          {/* Pending Orders */}
          <Card className="bg-zinc-800/50 border-zinc-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="h-5 w-5 text-yellow-500" />
                Pedidos Pendentes
                {pendingOrders.length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-500 rounded-full">
                    {pendingOrders.length}
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingOrders.length === 0 ? (
                <div className="text-center py-8 text-zinc-500">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Nenhum pedido pendente</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingOrders.slice(0, 5).map(order => (
                    <Link key={order.id} href={`/admin/pedidos/${order.id}`}>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-700/50 hover:bg-zinc-700 transition-colors cursor-pointer">
                        <div>
                          <p className="text-white font-medium">{order.orderNumber}</p>
                          <p className="text-xs text-zinc-400">
                            {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">
                            {formatCurrency(order.totalInCents)}
                          </p>
                          <span className="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-500 rounded">
                            Pendente
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                  {pendingOrders.length > 5 && (
                    <Link href="/admin/pedidos?status=pending">
                      <p className="text-center text-sm text-primary hover:underline cursor-pointer">
                        Ver todos ({pendingOrders.length})
                      </p>
                    </Link>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
