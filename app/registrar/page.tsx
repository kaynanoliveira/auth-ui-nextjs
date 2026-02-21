import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function page() {
  return (
    <main className="flex h-screen w-full items-center justify-center px-4">
      <Card className="w-full max-w-md border">
        <CardHeader>
          <div className="flex flex-col items-center gap-2 text-center">
            <CardTitle className="text-3xl font-bold">
              Criar uma conta
            </CardTitle>
            <CardDescription>
              Insira seu email e senha para criar sua conta.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {/* Formulário de login */}
          <form>
            <div className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="font-semibold">
                  Nome completo
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Digite seu nome completo"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="font-semibold">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Digite seu email"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="password" className="font-semibold">
                    Senha
                  </Label>
                  <Input
                    id="senha"
                    type="password"
                    placeholder="Digite sua senha"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password" className="font-semibold">
                    Confirme sua senha
                  </Label>
                  <Input
                    id="confirmar-senha"
                    type="password"
                    placeholder="Confirme sua senha"
                    required
                  />
                </div>
              </div>
              <CardDescription className="text-sm">
                Deve ter no mínimo 8 de caracteres
              </CardDescription>
              <Button className="w-full" asChild>
                <Link href="/">Criar uma conta</Link>
              </Button>
            </div>
          </form>
          <CardDescription className="mt-4 text-center">
            Já tem uma conta?{" "}
            <Link href="/" className="underline-offset-4 hover:underline">
              Iniciar sessão
            </Link>
          </CardDescription>
        </CardContent>
      </Card>
    </main>
  );
}
