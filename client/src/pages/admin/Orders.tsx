import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { ShoppingCart, Eye, Package, Clock, CheckCircle, Truck, XCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "Pendente", color: "bg-yellow-500/20 text-yellow-500", icon: Clock },
  paid: { label: "Pago", color: "bg-green-500/20 text-green-500", icon: CheckCircle },
  processing: { label: "Processando", color: "bg-blue-500/20 text-blue-500", icon: Package },
  shipped: { label: "Enviado", color: "bg-purple-500/20 text-purple-500", icon: Truck },
  delivered: { label: "Entregue", color: "bg-green-600/20 text-green-400", icon: CheckCircle },
  cancelled: { label: "Cancelado", color: "bg-red-500/20 text-red-500", icon: XCircle },
  refunded: { label: "Reembolsado", color: "bg-zinc-500/20 text-zinc-400", icon: XCircle },
};

export default function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  
  const { data, isLoading } = trpc.order.listAll.useQuery({
    status: statusFilter !== "all" ? statusFilter as OrderStatus : undefined,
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
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Pedidos</h1>
            <p className="text-zinc-400 mt-1">Gerencie os pedidos dos clientes</p>
          </div>
        </div>

        {/* Filters */}
        <Card className="bg-zinc-800/50 border-zinc-700">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4">
              <div className="w-full sm:w-auto">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[200px] bg-zinc-900 border-zinc-700 text-white">
                    <SelectValue placeholder="Filtrar por status" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-800 border-zinc-700">
                    <SelectItem value="all" className="text-zinc-300 focus:text-white focus:bg-zinc-700">
                      Todos os status
                    </SelectItem>
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <SelectItem 
                        key={key} 
                        value={key}
                        className="text-zinc-300 focus:text-white focus:bg-zinc-700"
                      >
                        {config.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card className="bg-zinc-800/50 border-zinc-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              Lista de Pedidos
              {data && (
                <Badge variant="secondary" className="ml-2 bg-zinc-700 text-zinc-300">
                  {data.total} pedidos
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12 text-zinc-500">
                Carregando pedidos...
              </div>
            ) : data?.orders.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="h-12 w-12 mx-auto mb-3 text-zinc-600" />
                <p className="text-zinc-500">
                  {statusFilter !== "all" 
                    ? `Nenhum pedido com status "${statusConfig[statusFilter as OrderStatus]?.label}"`
                    : "Nenhum pedido realizado ainda"
                  }
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-zinc-700 hover:bg-transparent">
                      <TableHead className="text-zinc-400">Pedido</TableHead>
                      <TableHead className="text-zinc-400">Data</TableHead>
                      <TableHead className="text-zinc-400">Status</TableHead>
                      <TableHead className="text-zinc-400">Pagamento</TableHead>
                      <TableHead className="text-zinc-400">Total</TableHead>
                      <TableHead className="text-zinc-400 text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.orders.map((order) => {
                      const status = statusConfig[order.status as OrderStatus] || statusConfig.pending;
                      const StatusIcon = status.icon;
                      
                      return (
                        <TableRow key={order.id} className="border-zinc-700 hover:bg-zinc-800/50">
                          <TableCell>
                            <div>
                              <p className="font-medium text-white font-mono">
                                {order.orderNumber}
                              </p>
                              <p className="text-xs text-zinc-500">
                                ID: {order.id}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="text-zinc-300">
                            {formatDate(order.createdAt)}
                          </TableCell>
                          <TableCell>
                            <Badge className={`${status.color} flex items-center gap-1 w-fit`}>
                              <StatusIcon className="h-3 w-3" />
                              {status.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-1">
                              <span className="text-zinc-300 text-sm capitalize">
                                {order.paymentMethod?.replace('_', ' ') || '-'}
                              </span>
                              <span className={`text-xs ${
                                order.paymentStatus === 'approved' ? 'text-green-500' :
                                order.paymentStatus === 'declined' ? 'text-red-500' :
                                'text-yellow-500'
                              }`}>
                                {order.paymentStatus === 'approved' ? 'Aprovado' :
                                 order.paymentStatus === 'declined' ? 'Recusado' :
                                 order.paymentStatus === 'pending' ? 'Pendente' :
                                 order.paymentStatus}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="text-white font-medium">
                              {formatCurrency(order.totalInCents)}
                            </p>
                          </TableCell>
                          <TableCell className="text-right">
                            <Link href={`/admin/pedidos/${order.id}`}>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-zinc-400 hover:text-white hover:bg-zinc-700"
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                Ver Detalhes
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
