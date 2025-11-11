import { DollarSign, Users, CreditCard, TrendingUp, ExternalLink, Edit2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

interface Subscription {
  id: string;
  userName: string;
  email: string;
  plan: string;
  status: "Ativo" | "Expirado" | "Cancelado";
  startDate: string;
  endDate: string;
  amount: string;
}

interface Plan {
  id: string;
  name: string;
  duration: number;
  price: string;
  checkoutLink: string;
}

export default function AdminDashboard() {
  const [plans, setPlans] = useState<Plan[]>([
    { id: "1", name: "Plano 7 Dias", duration: 7, price: "R$ 9,90", checkoutLink: "" },
    { id: "2", name: "Plano 30 Dias", duration: 30, price: "R$ 29,90", checkoutLink: "" },
    { id: "3", name: "Plano 60 Dias", duration: 60, price: "R$ 49,90", checkoutLink: "" },
  ]);

  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const subscriptions: Subscription[] = [
    {
      id: "1",
      userName: "João Silva",
      email: "joao@email.com",
      plan: "30 Dias",
      status: "Ativo",
      startDate: "01/01/2025",
      endDate: "31/01/2025",
      amount: "R$ 29,90",
    },
    {
      id: "2",
      userName: "Maria Santos",
      email: "maria@email.com",
      plan: "60 Dias",
      status: "Ativo",
      startDate: "15/12/2024",
      endDate: "15/02/2025",
      amount: "R$ 49,90",
    },
    {
      id: "3",
      userName: "Pedro Costa",
      email: "pedro@email.com",
      plan: "7 Dias",
      status: "Expirado",
      startDate: "20/12/2024",
      endDate: "27/12/2024",
      amount: "R$ 9,90",
    },
  ];

  const stats = {
    totalRevenue: "R$ 1.249,90",
    activeSubscribers: 24,
    totalSubscribers: 42,
    conversionRate: "57%",
  };

  const handleEditPlan = (plan: Plan) => {
    setEditingPlan(plan);
    setIsDialogOpen(true);
  };

  const handleSavePlan = () => {
    if (editingPlan) {
      setPlans(plans.map(p => p.id === editingPlan.id ? editingPlan : p));
      setIsDialogOpen(false);
      setEditingPlan(null);
      console.log("Plan updated:", editingPlan);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard - Proprietário</h1>
          <p className="text-muted-foreground">Gerencie assinaturas e pagamentos</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary" data-testid="text-revenue">
                {stats.totalRevenue}
              </div>
              <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Assinantes Ativos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-subs">
                {stats.activeSubscribers}
              </div>
              <p className="text-xs text-muted-foreground">De {stats.totalSubscribers} totais</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500" data-testid="text-conversion">
                {stats.conversionRate}
              </div>
              <p className="text-xs text-muted-foreground">+2.5% vs mês anterior</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Planos Ativos</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-plans">
                {plans.length}
              </div>
              <p className="text-xs text-muted-foreground">Disponíveis para venda</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Planos de Assinatura</CardTitle>
              <CardDescription>Configure os links de checkout para cada plano</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {plans.map((plan) => (
                <div key={plan.id} className="border border-border rounded-md p-4 space-y-3" data-testid={`plan-${plan.duration}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground">{plan.price}</p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleEditPlan(plan)}
                      data-testid={`button-edit-plan-${plan.duration}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {plan.checkoutLink ? (
                    <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-md">
                      <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <p className="text-xs truncate flex-1" data-testid={`text-checkout-link-${plan.duration}`}>
                        {plan.checkoutLink}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic">
                      Nenhum link de checkout configurado
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resumo Financeiro</CardTitle>
              <CardDescription>Visão geral dos últimos 30 dias</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Plano 7 Dias</span>
                  <span className="font-medium">R$ 89,10</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Plano 30 Dias</span>
                  <span className="font-medium">R$ 897,00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Plano 60 Dias</span>
                  <span className="font-medium">R$ 263,80</span>
                </div>
                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span className="text-primary">{stats.totalRevenue}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Assinantes Recentes</CardTitle>
            <CardDescription>Lista de todas as assinaturas e seus status</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead>Início</TableHead>
                  <TableHead>Término</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscriptions.map((sub) => (
                  <TableRow key={sub.id} data-testid={`row-subscription-${sub.id}`}>
                    <TableCell className="font-medium">{sub.userName}</TableCell>
                    <TableCell>{sub.email}</TableCell>
                    <TableCell>{sub.plan}</TableCell>
                    <TableCell>{sub.startDate}</TableCell>
                    <TableCell>{sub.endDate}</TableCell>
                    <TableCell>{sub.amount}</TableCell>
                    <TableCell>
                      <Badge
                        variant={sub.status === "Ativo" ? "default" : sub.status === "Expirado" ? "secondary" : "destructive"}
                        data-testid={`status-${sub.id}`}
                      >
                        {sub.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Plano - {editingPlan?.name}</DialogTitle>
            </DialogHeader>
            {editingPlan && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="plan-price">Preço</Label>
                  <Input
                    id="plan-price"
                    value={editingPlan.price}
                    onChange={(e) => setEditingPlan({ ...editingPlan, price: e.target.value })}
                    data-testid="input-plan-price"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout-link">Link de Checkout</Label>
                  <Input
                    id="checkout-link"
                    placeholder="https://seu-checkout.com/link"
                    value={editingPlan.checkoutLink}
                    onChange={(e) => setEditingPlan({ ...editingPlan, checkoutLink: e.target.value })}
                    data-testid="input-checkout-link"
                  />
                  <p className="text-xs text-muted-foreground">
                    Cole aqui o link do seu sistema de pagamento (ex: Stripe, PayPal, etc)
                  </p>
                </div>
                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleSavePlan} data-testid="button-save-plan">
                    Salvar
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
