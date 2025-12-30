import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { 
  ShoppingCart, 
  Minus, 
  Plus, 
  Trash2, 
  ArrowRight,
  Package,
  ArrowLeft
} from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function Cart() {
  const { user, loading } = useAuth();
  const utils = trpc.useUtils();

  const { data: cartData, isLoading } = trpc.cart.get.useQuery(undefined, {
    enabled: !!user,
  });

  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => {
      utils.cart.get.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeItemMutation = trpc.cart.removeItem.useMutation({
    onSuccess: () => {
      toast.success("Item removido do carrinho");
      utils.cart.get.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const clearCartMutation = trpc.cart.clear.useMutation({
    onSuccess: () => {
      toast.success("Carrinho limpo");
      utils.cart.get.invalidate();
    },
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    updateQuantityMutation.mutate({ itemId, quantity: newQuantity });
  };

  const handleRemoveItem = (itemId: number) => {
    removeItemMutation.mutate({ itemId });
  };

  // Not logged in
  if (!loading && !user) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <ShoppingCart className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Seu Carrinho
              </h1>
              <p className="text-zinc-400 mb-8">
                Faça login para visualizar e gerenciar seu carrinho de compras.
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
            <p className="text-zinc-500">Carregando carrinho...</p>
          </div>
        </section>
      </Layout>
    );
  }

  // Empty cart
  if (!cartData || cartData.items.length === 0) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <ShoppingCart className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Carrinho Vazio
              </h1>
              <p className="text-zinc-400 mb-8">
                Você ainda não adicionou nenhum produto ao carrinho.
              </p>
              <Link href="/loja">
                <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Continuar Comprando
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
            Seu Carrinho
          </h1>
          <p className="text-zinc-400 mt-2">
            {cartData.itemCount} {cartData.itemCount === 1 ? "item" : "itens"} no carrinho
          </p>
        </div>
      </section>

      <section className="py-12 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartData.items.map((item) => (
                <Card key={item.id} className="bg-zinc-800/50 border-zinc-700">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Product Image */}
                      <Link href={`/loja/produto/${item.product?.slug}`}>
                        <div className="w-full sm:w-32 aspect-square rounded-lg overflow-hidden bg-zinc-700 shrink-0">
                          {item.product?.imageUrl ? (
                            <img
                              src={item.product.imageUrl}
                              alt={item.product?.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="h-12 w-12 text-zinc-500" />
                            </div>
                          )}
                        </div>
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <Link href={`/loja/produto/${item.product?.slug}`}>
                            <h3 className="font-bold text-white hover:text-primary transition-colors">
                              {item.product?.name}
                            </h3>
                          </Link>
                          <p className="text-zinc-400 text-sm mt-1">
                            {formatCurrency(item.priceInCents)} por {item.product?.unit}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 border-zinc-700 text-white hover:bg-zinc-700"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= (item.product?.minQuantity ?? 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val > 0) {
                                  handleUpdateQuantity(item.id, val);
                                }
                              }}
                              className="w-16 h-8 text-center bg-zinc-800 border-zinc-700 text-white"
                              min={item.product?.minQuantity ?? 1}
                            />
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 border-zinc-700 text-white hover:bg-zinc-700"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Item Total & Remove */}
                          <div className="flex items-center gap-4">
                            <span className="text-white font-bold">
                              {formatCurrency(item.priceInCents * item.quantity)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:text-red-500 hover:bg-red-500/10"
                              onClick={() => handleRemoveItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Clear Cart */}
              <div className="flex justify-between items-center pt-4">
                <Link href="/loja">
                  <Button variant="ghost" className="text-zinc-400 hover:text-white">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Continuar Comprando
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  className="text-red-400 hover:text-red-500 hover:bg-red-500/10"
                  onClick={() => clearCartMutation.mutate()}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Limpar Carrinho
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="bg-zinc-800/50 border-zinc-700 sticky top-24">
                <CardContent className="p-6">
                  <h2 className="font-display font-bold text-xl text-white uppercase mb-6">
                    Resumo do Pedido
                  </h2>

                  <div className="space-y-3">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal ({cartData.itemCount} itens)</span>
                      <span>{formatCurrency(cartData.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Frete</span>
                      <span className="text-green-500">A calcular</span>
                    </div>
                  </div>

                  <Separator className="my-4 bg-zinc-700" />

                  <div className="flex justify-between text-white font-bold text-xl">
                    <span>Total</span>
                    <span className="text-primary">{formatCurrency(cartData.subtotal)}</span>
                  </div>

                  <Link href="/checkout">
                    <Button className="w-full mt-6 bg-primary text-black hover:bg-primary/90 font-bold py-6 text-lg">
                      Finalizar Compra
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>

                  <p className="text-zinc-500 text-xs text-center mt-4">
                    O frete será calculado na próxima etapa
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
