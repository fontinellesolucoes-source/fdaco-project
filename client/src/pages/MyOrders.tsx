import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { 
  Package, 
  Eye, 
  Clock, 
  CheckCircle, 
  Truck, 
  XCircle,
  ShoppingBag,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "Aguardando Pagamento", color: "bg-yellow-500/20 text-yellow-500", icon: Clock },
  paid: { label: "Pago", color: "bg-green-500/20 text-green-500", icon: CheckCircle },
  processing: { label: "Em Processamento", color: "bg-blue-500/20 text-blue-500", icon: Package },
  shipped: { label: "Enviado", color: "bg-purple-500/20 text-purple-500", icon: Truck },
  delivered: { label: "Entregue", color: "bg-green-600/20 text-green-400", icon: CheckCircle },
  cancelled: { label: "Cancelado", color: "bg-red-500/20 text-red-500", icon: XCircle },
  refunded: { label: "Reembolsado", color: "bg-zinc-500/20 text-zinc-400", icon: XCircle },
};

export default function MyOrders() {
  const { user, loading } = useAuth();

  const { data, isLoading } = trpc.order.myOrders.useQuery(undefined, {
    enabled: !!user,
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Not logged in
  if (!loading && !user) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <ShoppingBag className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Meus Pedidos
              </h1>
              <p className="text-zinc-400 mb-8">
                Faça login para visualizar seus pedidos.
              </p>
              <Button
                onClick={() => window.location.href = getLoginUrl()}
                className="bg-primary text-black hover:bg-primary/90 font-bold"
              >
                Fazer Login
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Loading
  if (loading || isLoading) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-zinc-500">Carregando pedidos...</p>
          </div>
        </section>
      </Layout>
    );
  }

  // No orders
  if (!data || data.orders.length === 0) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <ShoppingBag className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Nenhum Pedido
              </h1>
              <p className="text-zinc-400 mb-8">
                Você ainda não realizou nenhum pedido.
              </p>
              <Link href="/loja">
                <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
                  Ir para a Loja
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-black pt-32 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-bold text-4xl text-white uppercase">
            Meus Pedidos
          </h1>
          <p className="text-zinc-400 mt-2">
            {data.total} pedido(s) realizado(s)
          </p>
        </div>
      </section>

      <section className="py-12 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {data.orders.map((order) => {
              const status = statusConfig[order.status as OrderStatus] || statusConfig.pending;
              const StatusIcon = status.icon;

              return (
                <Card key={order.id} className="bg-zinc-800/50 border-zinc-700 hover:border-zinc-600 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className="text-white font-mono font-bold">
                            {order.orderNumber}
                          </span>
                          <Badge className={`${status.color} flex items-center gap-1`}>
                            <StatusIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-zinc-400 text-sm">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-zinc-500 text-xs">Total</p>
                          <p className="text-white font-bold text-lg">
                            {formatCurrency(order.totalInCents)}
                          </p>
                        </div>
                        <Link href={`/pedido/${order.orderNumber}`}>
                          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
                            <Eye className="h-4 w-4 mr-2" />
                            Ver Detalhes
                          </Button>
                        </Link>
                      </div>
                    </div>



                    {/* Tracking Info */}
                    {order.trackingCode && (
                      <div className="mt-4 pt-4 border-t border-zinc-700">
                        <div className="flex items-center gap-2 text-sm">
                          <Truck className="h-4 w-4 text-primary" />
                          <span className="text-zinc-400">Rastreio:</span>
                          <span className="text-white font-mono">{order.trackingCode}</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
