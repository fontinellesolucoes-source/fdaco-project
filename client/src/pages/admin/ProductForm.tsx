import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Save, Package, ImagePlus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { toast } from "sonner";

export default function ProductForm() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const isEditing = params.id && params.id !== 'novo';
  const productId = isEditing ? parseInt(params.id) : null;

  const { data: categories } = trpc.category.listAll.useQuery();
  const { data: existingProduct, isLoading: loadingProduct } = trpc.product.getById.useQuery(
    { id: productId! },
    { enabled: !!productId }
  );

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    categoryId: "",
    shortDescription: "",
    description: "",
    priceInCents: "",
    originalPriceInCents: "",
    stock: "0",
    unit: "un",
    minQuantity: "1",
    sku: "",
    imageUrl: "",
    weightInGrams: "",
    isFeatured: false,
    isActive: true,
    metaTitle: "",
    metaDescription: "",
  });

  // Load existing product data
  useEffect(() => {
    if (existingProduct) {
      setFormData({
        name: existingProduct.name,
        slug: existingProduct.slug,
        categoryId: existingProduct.categoryId.toString(),
        shortDescription: existingProduct.shortDescription || "",
        description: existingProduct.description || "",
        priceInCents: (existingProduct.priceInCents / 100).toFixed(2),
        originalPriceInCents: existingProduct.originalPriceInCents 
          ? (existingProduct.originalPriceInCents / 100).toFixed(2) 
          : "",
        stock: existingProduct.stock.toString(),
        unit: existingProduct.unit,
        minQuantity: existingProduct.minQuantity.toString(),
        sku: existingProduct.sku || "",
        imageUrl: existingProduct.imageUrl || "",
        weightInGrams: existingProduct.weightInGrams?.toString() || "",
        isFeatured: existingProduct.isFeatured,
        isActive: existingProduct.isActive,
        metaTitle: existingProduct.metaTitle || "",
        metaDescription: existingProduct.metaDescription || "",
      });
    }
  }, [existingProduct]);

  const utils = trpc.useUtils();
  
  const createMutation = trpc.product.create.useMutation({
    onSuccess: () => {
      toast.success("Produto criado com sucesso!");
      utils.product.listAll.invalidate();
      setLocation("/admin/produtos");
    },
    onError: (error) => {
      toast.error("Erro ao criar produto: " + error.message);
    },
  });

  const updateMutation = trpc.product.update.useMutation({
    onSuccess: () => {
      toast.success("Produto atualizado com sucesso!");
      utils.product.listAll.invalidate();
      setLocation("/admin/produtos");
    },
    onError: (error) => {
      toast.error("Erro ao atualizar produto: " + error.message);
    },
  });

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleNameChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      name: value,
      slug: prev.slug || generateSlug(value),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.categoryId || !formData.priceInCents) {
      toast.error("Preencha os campos obrigatórios");
      return;
    }

    const data = {
      name: formData.name,
      slug: formData.slug || generateSlug(formData.name),
      categoryId: parseInt(formData.categoryId),
      shortDescription: formData.shortDescription || undefined,
      description: formData.description || undefined,
      priceInCents: Math.round(parseFloat(formData.priceInCents) * 100),
      originalPriceInCents: formData.originalPriceInCents 
        ? Math.round(parseFloat(formData.originalPriceInCents) * 100) 
        : undefined,
      stock: parseInt(formData.stock) || 0,
      unit: formData.unit,
      minQuantity: parseInt(formData.minQuantity) || 1,
      sku: formData.sku || undefined,
      imageUrl: formData.imageUrl || undefined,
      weightInGrams: formData.weightInGrams ? parseInt(formData.weightInGrams) : undefined,
      isFeatured: formData.isFeatured,
      isActive: formData.isActive,
      metaTitle: formData.metaTitle || undefined,
      metaDescription: formData.metaDescription || undefined,
    };

    if (isEditing && productId) {
      updateMutation.mutate({ id: productId, ...data });
    } else {
      createMutation.mutate(data);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  if (isEditing && loadingProduct) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-12">
          <p className="text-zinc-500">Carregando produto...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/produtos">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white">
                {isEditing ? "Editar Produto" : "Novo Produto"}
              </h1>
              <p className="text-zinc-400 mt-1">
                {isEditing ? "Atualize as informações do produto" : "Adicione um novo produto ao catálogo"}
              </p>
            </div>
          </div>
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="bg-primary text-black hover:bg-primary/90 font-bold"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? "Salvando..." : "Salvar Produto"}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Informações Básicas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Nome do Produto *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="Ex: Telha Galvalume Trapezoidal"
                      className="bg-zinc-900 border-zinc-700 text-white"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Slug (URL)</Label>
                    <Input
                      value={formData.slug}
                      onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="telha-galvalume-trapezoidal"
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300">Categoria *</Label>
                  <Select
                    value={formData.categoryId}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, categoryId: value }))}
                  >
                    <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-800 border-zinc-700">
                      {categories?.map((cat) => (
                        <SelectItem 
                          key={cat.id} 
                          value={cat.id.toString()}
                          className="text-zinc-300 focus:text-white focus:bg-zinc-700"
                        >
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300">Descrição Curta</Label>
                  <Input
                    value={formData.shortDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, shortDescription: e.target.value }))}
                    placeholder="Breve descrição para listagens"
                    className="bg-zinc-900 border-zinc-700 text-white"
                    maxLength={500}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300">Descrição Completa</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Descrição detalhada do produto, especificações técnicas, etc."
                    className="bg-zinc-900 border-zinc-700 text-white min-h-[120px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Pricing & Inventory */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white">Preço e Estoque</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Preço (R$) *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.priceInCents}
                      onChange={(e) => setFormData(prev => ({ ...prev, priceInCents: e.target.value }))}
                      placeholder="0,00"
                      className="bg-zinc-900 border-zinc-700 text-white"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Preço Original (R$)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.originalPriceInCents}
                      onChange={(e) => setFormData(prev => ({ ...prev, originalPriceInCents: e.target.value }))}
                      placeholder="Para mostrar desconto"
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">SKU</Label>
                    <Input
                      value={formData.sku}
                      onChange={(e) => setFormData(prev => ({ ...prev, sku: e.target.value }))}
                      placeholder="Código do produto"
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Estoque</Label>
                    <Input
                      type="number"
                      min="0"
                      value={formData.stock}
                      onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Unidade</Label>
                    <Select
                      value={formData.unit}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, unit: value }))}
                    >
                      <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-800 border-zinc-700">
                        <SelectItem value="un" className="text-zinc-300 focus:text-white focus:bg-zinc-700">Unidade (un)</SelectItem>
                        <SelectItem value="m" className="text-zinc-300 focus:text-white focus:bg-zinc-700">Metro (m)</SelectItem>
                        <SelectItem value="m²" className="text-zinc-300 focus:text-white focus:bg-zinc-700">Metro² (m²)</SelectItem>
                        <SelectItem value="kg" className="text-zinc-300 focus:text-white focus:bg-zinc-700">Quilograma (kg)</SelectItem>
                        <SelectItem value="pc" className="text-zinc-300 focus:text-white focus:bg-zinc-700">Peça (pc)</SelectItem>
                        <SelectItem value="cx" className="text-zinc-300 focus:text-white focus:bg-zinc-700">Caixa (cx)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Qtd. Mínima</Label>
                    <Input
                      type="number"
                      min="1"
                      value={formData.minQuantity}
                      onChange={(e) => setFormData(prev => ({ ...prev, minQuantity: e.target.value }))}
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Peso (gramas)</Label>
                    <Input
                      type="number"
                      min="0"
                      value={formData.weightInGrams}
                      onChange={(e) => setFormData(prev => ({ ...prev, weightInGrams: e.target.value }))}
                      placeholder="Para frete"
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SEO */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white">SEO</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-zinc-300">Meta Título</Label>
                  <Input
                    value={formData.metaTitle}
                    onChange={(e) => setFormData(prev => ({ ...prev, metaTitle: e.target.value }))}
                    placeholder="Título para mecanismos de busca"
                    className="bg-zinc-900 border-zinc-700 text-white"
                    maxLength={200}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300">Meta Descrição</Label>
                  <Textarea
                    value={formData.metaDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, metaDescription: e.target.value }))}
                    placeholder="Descrição para mecanismos de busca"
                    className="bg-zinc-900 border-zinc-700 text-white"
                    maxLength={500}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Image */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <ImagePlus className="h-5 w-5 text-primary" />
                  Imagem
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.imageUrl ? (
                  <div className="relative">
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="w-full aspect-square object-cover rounded-lg bg-zinc-700"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
                      onClick={() => setFormData(prev => ({ ...prev, imageUrl: "" }))}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="w-full aspect-square rounded-lg bg-zinc-700 flex items-center justify-center">
                    <Package className="h-16 w-16 text-zinc-500" />
                  </div>
                )}
                <div className="space-y-2">
                  <Label className="text-zinc-300">URL da Imagem</Label>
                  <Input
                    value={formData.imageUrl}
                    onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                    placeholder="https://..."
                    className="bg-zinc-900 border-zinc-700 text-white"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-white">Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-zinc-300">Produto Ativo</Label>
                    <p className="text-xs text-zinc-500">Visível no catálogo</p>
                  </div>
                  <Switch
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-zinc-300">Produto Destaque</Label>
                    <p className="text-xs text-zinc-500">Exibir na página inicial</p>
                  </div>
                  <Switch
                    checked={formData.isFeatured}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isFeatured: checked }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
