import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { 
  Package, 
  ShoppingCart, 
  Minus, 
  Plus, 
  ArrowLeft,
  Truck,
  Shield,
  Phone,
  Check
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  
  const { user } = useAuth();
  const utils = trpc.useUtils();

  const { data: product, isLoading, error } = trpc.product.getBySlug.useQuery({ slug: params.slug });
  const { data: categories } = trpc.category.list.useQuery();

  const addToCartMutation = trpc.cart.addItem.useMutation({
    onSuccess: () => {
      toast.success("Produto adicionado ao carrinho!");
      utils.cart.get.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Faça login para adicionar ao carrinho");
      window.location.href = getLoginUrl();
      return;
    }
    if (!product) return;
    addToCartMutation.mutate({ productId: product.id, quantity });
  };

  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity(q => q + 1);
    }
  };

  const decrementQuantity = () => {
    if (product && quantity > product.minQuantity) {
      setQuantity(q => q - 1);
    }
  };

  const categoryName = categories?.find(c => c.id === product?.categoryId)?.name;

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
          <p className="text-zinc-500">Carregando produto...</p>
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="min-h-screen bg-zinc-900 flex flex-col items-center justify-center">
          <Package className="h-16 w-16 text-zinc-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Produto não encontrado</h2>
          <p className="text-zinc-400 mb-6">O produto que você procura não existe ou foi removido.</p>
          <Link href="/loja">
            <Button className="bg-primary text-black hover:bg-primary/90">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar à Loja
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  // Set initial quantity to minQuantity
  if (quantity < product.minQuantity) {
    setQuantity(product.minQuantity);
  }

  const discount = product.originalPriceInCents && product.originalPriceInCents > product.priceInCents
    ? Math.round((1 - product.priceInCents / product.originalPriceInCents) * 100)
    : 0;

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="bg-black pt-28 pb-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/loja" className="hover:text-white transition-colors">Loja</Link>
            {categoryName && (
              <>
                <span>/</span>
                <Link href={`/loja/categoria/${product.categoryId}`} className="hover:text-white transition-colors">
                  {categoryName}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-white">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-zinc-800 relative">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="h-32 w-32 text-zinc-600" />
                  </div>
                )}
                {discount > 0 && (
                  <Badge className="absolute top-4 left-4 bg-red-500 text-white text-lg px-3 py-1">
                    {discount}% OFF
                  </Badge>
                )}
                {product.isFeatured && (
                  <Badge className="absolute top-4 right-4 bg-primary text-black">
                    Destaque
                  </Badge>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                {categoryName && (
                  <span className="text-primary font-mono text-sm uppercase tracking-wider">
                    {categoryName}
                  </span>
                )}
                <h1 className="font-display font-bold text-3xl md:text-4xl text-white uppercase mt-2">
                  {product.name}
                </h1>
                {product.sku && (
                  <p className="text-zinc-500 text-sm mt-2">SKU: {product.sku}</p>
                )}
              </div>

              {product.shortDescription && (
                <p className="text-zinc-400 text-lg">
                  {product.shortDescription}
                </p>
              )}

              {/* Price */}
              <div className="bg-zinc-800/50 rounded-lg p-6">
                <div className="flex items-end gap-4">
                  {product.originalPriceInCents && product.originalPriceInCents > product.priceInCents && (
                    <span className="text-zinc-500 text-xl line-through">
                      {formatCurrency(product.originalPriceInCents)}
                    </span>
                  )}
                  <span className="text-primary font-bold text-4xl">
                    {formatCurrency(product.priceInCents)}
                  </span>
                </div>
                <p className="text-zinc-400 mt-2">
                  por {product.unit} | Quantidade mínima: {product.minQuantity} {product.unit}
                </p>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.stock > 0 ? (
                  <>
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="text-green-500">
                      {product.stock > 10 ? "Em estoque" : `Últimas ${product.stock} unidades`}
                    </span>
                  </>
                ) : (
                  <span className="text-red-500">Produto indisponível</span>
                )}
              </div>

              {/* Quantity & Add to Cart */}
              {product.stock > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-zinc-400">Quantidade:</span>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={decrementQuantity}
                        disabled={quantity <= product.minQuantity}
                        className="border-zinc-700 text-white hover:bg-zinc-800"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          if (val >= product.minQuantity && val <= product.stock) {
                            setQuantity(val);
                          }
                        }}
                        className="w-20 text-center bg-zinc-800 border-zinc-700 text-white"
                        min={product.minQuantity}
                        max={product.stock}
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={incrementQuantity}
                        disabled={quantity >= product.stock}
                        className="border-zinc-700 text-white hover:bg-zinc-800"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <span className="text-zinc-500">{product.unit}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-zinc-400">Total:</span>
                    <span className="text-white font-bold text-2xl">
                      {formatCurrency(product.priceInCents * quantity)}
                    </span>
                  </div>

                  <Button
                    onClick={handleAddToCart}
                    disabled={addToCartMutation.isPending}
                    className="w-full bg-primary text-black hover:bg-primary/90 font-bold text-lg py-6"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {addToCartMutation.isPending ? "Adicionando..." : "Adicionar ao Carrinho"}
                  </Button>
                </div>
              )}

              <Separator className="bg-zinc-700" />

              {/* Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 text-zinc-400">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="text-sm">Entrega para todo Brasil</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-sm">Garantia de qualidade</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="text-sm">Suporte técnico</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-16">
              <h2 className="font-display font-bold text-2xl text-white uppercase mb-6">
                Descrição do Produto
              </h2>
              <div className="bg-zinc-800/50 rounded-lg p-6">
                <p className="text-zinc-300 whitespace-pre-wrap">
                  {product.description}
                </p>
              </div>
            </div>
          )}

          {/* Specifications */}
          {product.specifications && (
            <div className="mt-12">
              <h2 className="font-display font-bold text-2xl text-white uppercase mb-6">
                Especificações Técnicas
              </h2>
              <div className="bg-zinc-800/50 rounded-lg p-6">
                <pre className="text-zinc-300 whitespace-pre-wrap font-sans">
                  {product.specifications}
                </pre>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white uppercase mb-4">
            Precisa de ajuda com seu pedido?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            Nossa equipe está pronta para ajudar com orçamentos personalizados e dúvidas técnicas.
          </p>
          <a 
            href="https://api.whatsapp.com/send?phone=5592992002002&text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20produto%20" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button className="bg-green-600 text-white hover:bg-green-700 font-bold">
              <Phone className="h-4 w-4 mr-2" />
              Falar com Consultor
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
