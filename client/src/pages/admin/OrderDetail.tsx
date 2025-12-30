import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { 
  ArrowLeft, 
  Package, 
  MapPin, 
  CreditCard, 
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  User,
  Phone,
  Mail
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "wouter";
import { toast } from "sonner";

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

export default function OrderDetail() {
  const params = useParams<{ id: string }>();
  const orderId = parseInt(params.id);
  
  const [newStatus, setNewStatus] = useState<string>("");
  const [adminNotes, setAdminNotes] = useState("");
  const [trackingCode, setTrackingCode] = useState("");

  const utils = trpc.useUtils();
  const { data: order, isLoading } = trpc.order.getById.useQuery({ id: orderId });

  const updateStatusMutation = trpc.order.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado com sucesso!");
      utils.order.getById.invalidate({ id: orderId });
      utils.order.listAll.invalidate();
      setNewStatus("");
      setAdminNotes("");
    },
    onError: (error) => {
      toast.error("Erro ao atualizar status: " + error.message);
    },
  });

  const updateTrackingMutation = trpc.order.updateTracking.useMutation({
    onSuccess: () => {
      toast.success("Código de rastreio atualizado!");
      utils.order.getById.invalidate({ id: orderId });
      setTrackingCode("");
    },
    onError: (error) => {
      toast.error("Erro ao atualizar rastreio: " + error.message);
    },
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleUpdateStatus = () => {
    if (!newStatus) {
      toast.error("Selecione um status");
      return;
    }
    updateStatusMutation.mutate({
      id: orderId,
      status: newStatus as OrderStatus,
      adminNotes: adminNotes || undefined,
    });
  };

  const handleUpdateTracking = () => {
    if (!trackingCode) {
      toast.error("Digite o código de rastreio");
      return;
    }
    updateTrackingMutation.mutate({
      id: orderId,
      trackingCode,
    });
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-12">
          <p className="text-zinc-500">Carregando pedido...</p>
        </div>
      </AdminLayout>
    );
  }

  if (!order) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center py-12">
          <Package className="h-12 w-12 text-zinc-600 mb-4" />
          <p className="text-zinc-500">Pedido não encontrado</p>
          <Link href="/admin/pedidos">
            <Button variant="outline" className="mt-4 border-zinc-700 text-zinc-300">
              Voltar aos Pedidos
            </Button>
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const status = statusConfig[order.status as OrderStatus] || statusConfig.pending;
  const StatusIcon = status.icon;
  const shippingAddress = order.shippingAddress ? JSON.parse(order.shippingAddress) : null;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/pedidos">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-white font-mono">
                  {order.orderNumber}
                </h1>
                <Badge className={`${status.color} flex items-center gap-1`}>
                  <StatusIcon className="h-3 w-3" />
                  {status.label}
                </Badge>
              </div>
              <p className="text-zinc-400 mt-1">
                Criado em {formatDate(order.createdAt)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Itens do Pedido
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 bg-zinc-700/30 rounded-lg">
                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-16 h-16 rounded-lg object-cover bg-zinc-700"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-lg bg-zinc-700 flex items-center justify-center">
                          <Package className="h-8 w-8 text-zinc-500" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-white">{item.productName}</p>
                        <p className="text-sm text-zinc-400">
                          SKU: {item.productSku || '-'}
                        </p>
                        <p className="text-sm text-zinc-400">
                          {item.quantity}x {formatCurrency(item.unitPriceInCents)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-white">
                          {formatCurrency(item.totalInCents)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-4 bg-zinc-700" />

                <div className="space-y-2">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal</span>
                    <span>{formatCurrency(order.subtotalInCents)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Frete</span>
                    <span>{formatCurrency(order.shippingInCents)}</span>
                  </div>
                  {order.discountInCents > 0 && (
                    <div className="flex justify-between text-green-500">
                      <span>Desconto</span>
                      <span>-{formatCurrency(order.discountInCents)}</span>
                    </div>
                  )}
                  <Separator className="bg-zinc-700" />
                  <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(order.totalInCents)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Update Status */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white">Atualizar Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Novo Status</Label>
                    <Select value={newStatus} onValueChange={setNewStatus}>
                      <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                        <SelectValue placeholder="Selecione o status" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-800 border-zinc-700">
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
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Notas Internas</Label>
                    <Input
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      placeholder="Observações (opcional)"
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleUpdateStatus}
                  disabled={updateStatusMutation.isPending}
                  className="bg-primary text-black hover:bg-primary/90 font-bold"
                >
                  {updateStatusMutation.isPending ? "Atualizando..." : "Atualizar Status"}
                </Button>
              </CardContent>
            </Card>

            {/* Tracking */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  Rastreamento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.trackingCode && (
                  <div className="p-3 bg-zinc-700/30 rounded-lg">
                    <p className="text-zinc-400 text-sm">Código atual:</p>
                    <p className="text-white font-mono text-lg">{order.trackingCode}</p>
                  </div>
                )}
                <div className="flex gap-4">
                  <Input
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="Código de rastreio"
                    className="bg-zinc-900 border-zinc-700 text-white flex-1"
                  />
                  <Button
                    onClick={handleUpdateTracking}
                    disabled={updateTrackingMutation.isPending}
                    className="bg-primary text-black hover:bg-primary/90 font-bold"
                  >
                    {updateTrackingMutation.isPending ? "Salvando..." : "Salvar"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Info */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Pagamento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Método</span>
                  <span className="text-white capitalize">
                    {order.paymentMethod?.replace('_', ' ') || '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Status</span>
                  <span className={`font-medium ${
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
                {order.paymentId && (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">ID</span>
                    <span className="text-white font-mono text-xs truncate max-w-[150px]">
                      {order.paymentId}
                    </span>
                  </div>
                )}
                {order.paidAt && (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Pago em</span>
                    <span className="text-white text-sm">
                      {formatDate(order.paidAt)}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shipping Address */}
            {shippingAddress && (
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Endereço de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-white">
                    <User className="h-4 w-4 text-zinc-500" />
                    {shippingAddress.recipientName}
                  </div>
                  {shippingAddress.phone && (
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Phone className="h-4 w-4 text-zinc-500" />
                      {shippingAddress.phone}
                    </div>
                  )}
                  <Separator className="bg-zinc-700" />
                  <p className="text-zinc-300">
                    {shippingAddress.street}, {shippingAddress.number}
                    {shippingAddress.complement && ` - ${shippingAddress.complement}`}
                  </p>
                  <p className="text-zinc-400">
                    {shippingAddress.neighborhood}
                  </p>
                  <p className="text-zinc-400">
                    {shippingAddress.city} - {shippingAddress.state}
                  </p>
                  <p className="text-zinc-400 font-mono">
                    CEP: {shippingAddress.zipCode}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Customer Notes */}
            {order.notes && (
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-white">Observações do Cliente</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-300">{order.notes}</p>
                </CardContent>
              </Card>
            )}

            {/* Admin Notes */}
            {order.adminNotes && (
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-white">Notas Internas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-300">{order.adminNotes}</p>
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white">Histórico</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <div>
                      <p className="text-white text-sm">Pedido criado</p>
                      <p className="text-zinc-500 text-xs">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  {order.paidAt && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                      <div>
                        <p className="text-white text-sm">Pagamento confirmado</p>
                        <p className="text-zinc-500 text-xs">{formatDate(order.paidAt)}</p>
                      </div>
                    </div>
                  )}
                  {order.deliveredAt && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                      <div>
                        <p className="text-white text-sm">Pedido entregue</p>
                        <p className="text-zinc-500 text-xs">{formatDate(order.deliveredAt)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
