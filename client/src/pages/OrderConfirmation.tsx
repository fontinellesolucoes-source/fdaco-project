import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { 
  CheckCircle, 
  Package, 
  MapPin, 
  CreditCard,
  Copy,
  ArrowRight,
  Clock,
  QrCode
} from "lucide-react";
import { Link, useParams } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function OrderConfirmation() {
  const params = useParams<{ orderNumber: string }>();
  const { user, loading } = useAuth();

  const { data: order, isLoading, error } = trpc.order.getByNumber.useQuery(
    { orderNumber: params.orderNumber },
    { enabled: !!user }
  );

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

  const copyOrderNumber = () => {
    navigator.clipboard.writeText(params.orderNumber);
    toast.success("Número do pedido copiado!");
  };

  // Not logged in
  if (!loading && !user) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <Package className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Ver Pedido
              </h1>
              <p className="text-zinc-400 mb-8">
                Faça login para visualizar os detalhes do seu pedido.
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
            <p className="text-zinc-500">Carregando pedido...</p>
          </div>
        </section>
      </Layout>
    );
  }

  // Order not found
  if (error || !order) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <Package className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Pedido Não Encontrado
              </h1>
              <p className="text-zinc-400 mb-8">
                O pedido que você procura não existe ou você não tem permissão para visualizá-lo.
              </p>
              <Link href="/meus-pedidos">
                <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
                  Ver Meus Pedidos
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  const shippingAddress = order.shippingAddress ? JSON.parse(order.shippingAddress) : null;

  return (
    <Layout>
      <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Success Header */}
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-white uppercase mb-4">
                Pedido Confirmado!
              </h1>
              <p className="text-zinc-400 text-lg">
                Obrigado pela sua compra. Você receberá um e-mail com os detalhes do pedido.
              </p>
            </div>

            {/* Order Number */}
            <Card className="bg-zinc-800/50 border-zinc-700 mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="text-zinc-400 text-sm">Número do Pedido</p>
                    <p className="text-white font-mono text-2xl font-bold">{order.orderNumber}</p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={copyOrderNumber}
                    className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copiar
                  </Button>
                </div>
                <Separator className="my-4 bg-zinc-700" />
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <p className="text-zinc-500">Data do Pedido</p>
                    <p className="text-white">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500">Status</p>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span className="text-yellow-500">Aguardando Pagamento</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-zinc-500">Forma de Pagamento</p>
                    <p className="text-white capitalize">
                      {order.paymentMethod?.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Instructions */}
            {order.paymentMethod === 'pix' && order.paymentStatus === 'pending' && (
              <Card className="bg-green-500/10 border-green-500/30 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <QrCode className="h-8 w-8 text-green-500 shrink-0" />
                    <div>
                      <h3 className="text-white font-bold mb-2">Pagamento via PIX</h3>
                      <p className="text-zinc-300 text-sm mb-4">
                        Escaneie o QR Code ou copie o código PIX para realizar o pagamento. 
                        O pedido será processado automaticamente após a confirmação.
                      </p>
                      <div className="bg-zinc-900 rounded-lg p-4 text-center">
                        <p className="text-zinc-500 text-sm mb-2">QR Code será enviado por e-mail</p>
                        <p className="text-primary font-bold text-2xl">
                          {formatCurrency(order.totalInCents)}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Order Items */}
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardContent className="p-6">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    Itens do Pedido
                  </h3>
                  <div className="space-y-3">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <div>
                          <p className="text-white">{item.productName}</p>
                          <p className="text-zinc-500">
                            {item.quantity}x {formatCurrency(item.unitPriceInCents)}
                          </p>
                        </div>
                        <span className="text-white">
                          {formatCurrency(item.totalInCents)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4 bg-zinc-700" />
                  <div className="space-y-2">
                    <div className="flex justify-between text-zinc-400 text-sm">
                      <span>Subtotal</span>
                      <span>{formatCurrency(order.subtotalInCents)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400 text-sm">
                      <span>Frete</span>
                      <span>{formatCurrency(order.shippingInCents)}</span>
                    </div>
                    {order.discountInCents > 0 && (
                      <div className="flex justify-between text-green-500 text-sm">
                        <span>Desconto</span>
                        <span>-{formatCurrency(order.discountInCents)}</span>
                      </div>
                    )}
                    <Separator className="bg-zinc-700" />
                    <div className="flex justify-between text-white font-bold">
                      <span>Total</span>
                      <span className="text-primary">{formatCurrency(order.totalInCents)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              {shippingAddress && (
                <Card className="bg-zinc-800/50 border-zinc-700">
                  <CardContent className="p-6">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      Endereço de Entrega
                    </h3>
                    <div className="text-sm">
                      <p className="text-white font-medium">{shippingAddress.recipientName}</p>
                      {shippingAddress.phone && (
                        <p className="text-zinc-400">{shippingAddress.phone}</p>
                      )}
                      <p className="text-zinc-400 mt-2">
                        {shippingAddress.street}, {shippingAddress.number}
                        {shippingAddress.complement && ` - ${shippingAddress.complement}`}
                      </p>
                      <p className="text-zinc-400">{shippingAddress.neighborhood}</p>
                      <p className="text-zinc-400">
                        {shippingAddress.city} - {shippingAddress.state}
                      </p>
                      <p className="text-zinc-500">CEP: {shippingAddress.zipCode}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/meus-pedidos">
                <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 w-full sm:w-auto">
                  Ver Meus Pedidos
                </Button>
              </Link>
              <Link href="/loja">
                <Button className="bg-primary text-black hover:bg-primary/90 font-bold w-full sm:w-auto">
                  Continuar Comprando
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Help */}
            <div className="text-center mt-12 p-6 bg-zinc-800/30 rounded-lg">
              <p className="text-zinc-400 mb-2">Precisa de ajuda com seu pedido?</p>
              <a 
                href="https://api.whatsapp.com/send?phone=5592992002002" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Fale conosco pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
