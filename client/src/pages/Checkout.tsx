import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { 
  MapPin, 
  CreditCard, 
  Package,
  ArrowLeft,
  Plus,
  Check,
  QrCode
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface AddressFormData {
  label: string;
  recipientName: string;
  phone: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

const defaultAddressForm: AddressFormData = {
  label: "",
  recipientName: "",
  phone: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
  zipCode: "",
};

export default function Checkout() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();

  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>("pix");
  const [notes, setNotes] = useState("");
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [addressForm, setAddressForm] = useState<AddressFormData>(defaultAddressForm);

  const { data: cartData, isLoading: cartLoading } = trpc.cart.get.useQuery(undefined, {
    enabled: !!user,
  });

  const { data: addresses, isLoading: addressesLoading } = trpc.address.list.useQuery(undefined, {
    enabled: !!user,
  });

  const createAddressMutation = trpc.address.create.useMutation({
    onSuccess: (newAddress) => {
      toast.success("Endereço adicionado!");
      utils.address.list.invalidate();
      setIsAddressDialogOpen(false);
      setAddressForm(defaultAddressForm);
      if (newAddress) {
        setSelectedAddressId(newAddress.id);
      }
    },
    onError: (error) => {
      toast.error("Erro ao adicionar endereço: " + error.message);
    },
  });

  const createOrderMutation = trpc.order.create.useMutation({
    onSuccess: (order) => {
      toast.success("Pedido realizado com sucesso!");
      utils.cart.get.invalidate();
      if (order) {
        setLocation(`/pedido/${order.orderNumber}`);
      }
    },
    onError: (error) => {
      toast.error("Erro ao criar pedido: " + error.message);
    },
  });

  // Select default address
  useEffect(() => {
    if (addresses && addresses.length > 0 && !selectedAddressId) {
      const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddr.id);
    }
  }, [addresses, selectedAddressId]);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.recipientName || !addressForm.street || !addressForm.number || 
        !addressForm.neighborhood || !addressForm.city || !addressForm.state || !addressForm.zipCode) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
    createAddressMutation.mutate({
      ...addressForm,
      isDefault: addresses?.length === 0,
    });
  };

  const handleSubmitOrder = () => {
    if (!selectedAddressId) {
      toast.error("Selecione um endereço de entrega");
      return;
    }
    if (!paymentMethod) {
      toast.error("Selecione uma forma de pagamento");
      return;
    }

    createOrderMutation.mutate({
      addressId: selectedAddressId,
      paymentMethod: paymentMethod as 'pix' | 'credit_card' | 'boleto' | 'transfer',
      notes: notes || undefined,
    });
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
                Finalizar Compra
              </h1>
              <p className="text-zinc-400 mb-8">
                Faça login para continuar com seu pedido.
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
  if (loading || cartLoading || addressesLoading) {
    return (
      <Layout>
        <section className="min-h-screen bg-zinc-900 pt-32 pb-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-zinc-500">Carregando...</p>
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
              <Package className="h-16 w-16 mx-auto mb-6 text-zinc-600" />
              <h1 className="font-display font-bold text-3xl text-white uppercase mb-4">
                Carrinho Vazio
              </h1>
              <p className="text-zinc-400 mb-8">
                Adicione produtos ao carrinho antes de finalizar a compra.
              </p>
              <Link href="/loja">
                <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Ir para a Loja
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
          <Link href="/carrinho">
            <Button variant="ghost" className="text-zinc-400 hover:text-white mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao Carrinho
            </Button>
          </Link>
          <h1 className="font-display font-bold text-4xl text-white uppercase">
            Finalizar Compra
          </h1>
        </div>
      </section>

      <section className="py-12 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Endereço de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {addresses && addresses.length > 0 ? (
                    <RadioGroup
                      value={selectedAddressId?.toString()}
                      onValueChange={(val) => setSelectedAddressId(parseInt(val))}
                      className="space-y-3"
                    >
                      {addresses.map((addr) => (
                        <div
                          key={addr.id}
                          className={`flex items-start gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                            selectedAddressId === addr.id
                              ? "border-primary bg-primary/5"
                              : "border-zinc-700 hover:border-zinc-600"
                          }`}
                          onClick={() => setSelectedAddressId(addr.id)}
                        >
                          <RadioGroupItem value={addr.id.toString()} className="mt-1" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-white">
                                {addr.label || addr.recipientName}
                              </span>
                              {addr.isDefault && (
                                <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded">
                                  Padrão
                                </span>
                              )}
                            </div>
                            <p className="text-zinc-400 text-sm mt-1">
                              {addr.street}, {addr.number}
                              {addr.complement && ` - ${addr.complement}`}
                            </p>
                            <p className="text-zinc-400 text-sm">
                              {addr.neighborhood}, {addr.city} - {addr.state}
                            </p>
                            <p className="text-zinc-500 text-sm">CEP: {addr.zipCode}</p>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                  ) : (
                    <p className="text-zinc-400 text-center py-4">
                      Nenhum endereço cadastrado
                    </p>
                  )}

                  <Button
                    variant="outline"
                    className="w-full mt-4 border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                    onClick={() => setIsAddressDialogOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Novo Endereço
                  </Button>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Forma de Pagamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                    className="space-y-3"
                  >
                    <div
                      className={`flex items-center gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                        paymentMethod === "pix"
                          ? "border-primary bg-primary/5"
                          : "border-zinc-700 hover:border-zinc-600"
                      }`}
                      onClick={() => setPaymentMethod("pix")}
                    >
                      <RadioGroupItem value="pix" />
                      <QrCode className="h-5 w-5 text-green-500" />
                      <div className="flex-1">
                        <span className="font-medium text-white">PIX</span>
                        <p className="text-zinc-400 text-sm">Pagamento instantâneo</p>
                      </div>
                      <span className="text-green-500 text-sm font-medium">5% de desconto</span>
                    </div>

                    <div
                      className={`flex items-center gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                        paymentMethod === "credit_card"
                          ? "border-primary bg-primary/5"
                          : "border-zinc-700 hover:border-zinc-600"
                      }`}
                      onClick={() => setPaymentMethod("credit_card")}
                    >
                      <RadioGroupItem value="credit_card" />
                      <CreditCard className="h-5 w-5 text-blue-500" />
                      <div className="flex-1">
                        <span className="font-medium text-white">Cartão de Crédito</span>
                        <p className="text-zinc-400 text-sm">Parcele em até 12x</p>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                        paymentMethod === "boleto"
                          ? "border-primary bg-primary/5"
                          : "border-zinc-700 hover:border-zinc-600"
                      }`}
                      onClick={() => setPaymentMethod("boleto")}
                    >
                      <RadioGroupItem value="boleto" />
                      <Package className="h-5 w-5 text-zinc-400" />
                      <div className="flex-1">
                        <span className="font-medium text-white">Boleto Bancário</span>
                        <p className="text-zinc-400 text-sm">Vencimento em 3 dias úteis</p>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                        paymentMethod === "transfer"
                          ? "border-primary bg-primary/5"
                          : "border-zinc-700 hover:border-zinc-600"
                      }`}
                      onClick={() => setPaymentMethod("transfer")}
                    >
                      <RadioGroupItem value="transfer" />
                      <Package className="h-5 w-5 text-zinc-400" />
                      <div className="flex-1">
                        <span className="font-medium text-white">Transferência Bancária</span>
                        <p className="text-zinc-400 text-sm">TED ou DOC</p>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card className="bg-zinc-800/50 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-white">Observações (opcional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Instruções especiais para entrega, referências, etc."
                    className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="bg-zinc-800/50 border-zinc-700 sticky top-24">
                <CardContent className="p-6">
                  <h2 className="font-display font-bold text-xl text-white uppercase mb-6">
                    Resumo do Pedido
                  </h2>

                  {/* Items */}
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cartData.items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-12 h-12 rounded bg-zinc-700 shrink-0 overflow-hidden">
                          {item.product?.imageUrl ? (
                            <img
                              src={item.product.imageUrl}
                              alt={item.product?.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="h-6 w-6 text-zinc-500" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm truncate">{item.product?.name}</p>
                          <p className="text-zinc-500 text-xs">
                            {item.quantity}x {formatCurrency(item.priceInCents)}
                          </p>
                        </div>
                        <span className="text-white text-sm">
                          {formatCurrency(item.priceInCents * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4 bg-zinc-700" />

                  <div className="space-y-3">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal</span>
                      <span>{formatCurrency(cartData.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Frete</span>
                      <span className="text-green-500">A combinar</span>
                    </div>
                    {paymentMethod === "pix" && (
                      <div className="flex justify-between text-green-500">
                        <span>Desconto PIX (5%)</span>
                        <span>-{formatCurrency(Math.round(cartData.subtotal * 0.05))}</span>
                      </div>
                    )}
                  </div>

                  <Separator className="my-4 bg-zinc-700" />

                  <div className="flex justify-between text-white font-bold text-xl">
                    <span>Total</span>
                    <span className="text-primary">
                      {formatCurrency(
                        paymentMethod === "pix" 
                          ? Math.round(cartData.subtotal * 0.95)
                          : cartData.subtotal
                      )}
                    </span>
                  </div>

                  <Button
                    onClick={handleSubmitOrder}
                    disabled={createOrderMutation.isPending || !selectedAddressId}
                    className="w-full mt-6 bg-primary text-black hover:bg-primary/90 font-bold py-6 text-lg"
                  >
                    {createOrderMutation.isPending ? (
                      "Processando..."
                    ) : (
                      <>
                        <Check className="h-5 w-5 mr-2" />
                        Confirmar Pedido
                      </>
                    )}
                  </Button>

                  <p className="text-zinc-500 text-xs text-center mt-4">
                    Ao confirmar, você concorda com nossos termos de serviço
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Add Address Dialog */}
      <Dialog open={isAddressDialogOpen} onOpenChange={setIsAddressDialogOpen}>
        <DialogContent className="bg-zinc-900 border-zinc-700 sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-white">Novo Endereço</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddAddress} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Nome do Destinatário *</Label>
                <Input
                  value={addressForm.recipientName}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, recipientName: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Telefone</Label>
                <Input
                  value={addressForm.phone}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300">CEP *</Label>
              <Input
                value={addressForm.zipCode}
                onChange={(e) => setAddressForm(prev => ({ ...prev, zipCode: e.target.value }))}
                className="bg-zinc-800 border-zinc-700 text-white"
                maxLength={9}
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 space-y-2">
                <Label className="text-zinc-300">Rua *</Label>
                <Input
                  value={addressForm.street}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, street: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Número *</Label>
                <Input
                  value={addressForm.number}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, number: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300">Complemento</Label>
              <Input
                value={addressForm.complement}
                onChange={(e) => setAddressForm(prev => ({ ...prev, complement: e.target.value }))}
                className="bg-zinc-800 border-zinc-700 text-white"
                placeholder="Apto, bloco, etc."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Bairro *</Label>
                <Input
                  value={addressForm.neighborhood}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, neighborhood: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Cidade *</Label>
                <Input
                  value={addressForm.city}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, city: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Estado *</Label>
                <Input
                  value={addressForm.state}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, state: e.target.value.toUpperCase() }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  maxLength={2}
                  placeholder="AM"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-300">Apelido</Label>
                <Input
                  value={addressForm.label}
                  onChange={(e) => setAddressForm(prev => ({ ...prev, label: e.target.value }))}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  placeholder="Casa, Trabalho..."
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddressDialogOpen(false)}
                className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={createAddressMutation.isPending}
                className="bg-primary text-black hover:bg-primary/90 font-bold"
              >
                {createAddressMutation.isPending ? "Salvando..." : "Salvar Endereço"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
