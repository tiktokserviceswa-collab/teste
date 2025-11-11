import { User, CreditCard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface UserAccountProps {
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  subscription?: {
    plan: string;
    status: string;
    nextBillingDate: string;
    price: string;
  };
  onCancelSubscription?: () => void;
  onLogout?: () => void;
}

export default function UserAccount({ user, subscription, onCancelSubscription, onLogout }: UserAccountProps) {
  const defaultUser = user || {
    name: "João Silva",
    email: "joao.silva@email.com",
  };

  const defaultSubscription = subscription || {
    plan: "Premium",
    status: "Ativa",
    nextBillingDate: "15/01/2025",
    price: "R$ 29,90/mês",
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Minha Conta</h1>
          <p className="text-muted-foreground">Gerencie suas informações e assinatura</p>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações da Conta</CardTitle>
              <CardDescription>Seus dados pessoais</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={defaultUser.avatar} alt={defaultUser.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    <User className="h-10 w-10" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xl font-medium" data-testid="text-user-name">
                    {defaultUser.name}
                  </p>
                  <p className="text-muted-foreground" data-testid="text-user-email">
                    {defaultUser.email}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Assinatura
              </CardTitle>
              <CardDescription>Detalhes do seu plano</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Plano {defaultSubscription.plan}</p>
                  <p className="text-sm text-muted-foreground">{defaultSubscription.price}</p>
                </div>
                <Badge variant={defaultSubscription.status === "Ativa" ? "default" : "secondary"}>
                  {defaultSubscription.status}
                </Badge>
              </div>

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Próximo pagamento:</span>
                  <span className="font-medium">{defaultSubscription.nextBillingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Forma de pagamento:</span>
                  <span className="font-medium">Cartão •••• 4242</span>
                </div>
              </div>

              <Separator />

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" data-testid="button-manage-payment">
                  Gerenciar Pagamento
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={onCancelSubscription}
                  data-testid="button-cancel-subscription"
                >
                  Cancelar Assinatura
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Configurações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" data-testid="button-change-password">
                Alterar Senha
              </Button>
              <Button variant="outline" className="w-full justify-start" data-testid="button-preferences">
                Preferências
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-destructive hover:text-destructive"
                onClick={onLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
