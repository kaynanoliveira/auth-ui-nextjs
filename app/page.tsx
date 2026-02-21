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

export default function Home() {
  return (
    <main className="flex h-screen w-full items-center justify-center px-4">
      <Card className="w-full max-w-md border">
        <CardHeader>
          <div className="flex flex-col items-center gap-2 text-center">
            <CardTitle className="text-3xl font-bold">Login</CardTitle>
            <CardDescription>
              Insira seu email e senha para acessar sua conta.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {/* Formulário de login */}
          <form>
            <div className="flex flex-col gap-4">
              <Label htmlFor="email" className="font-semibold">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Digite seu email"
                required
              />
              <div className="flex items-center">
                <Label htmlFor="password" className="font-semibold">
                  Senha
                </Label>
                <a
                  href="#"
                  className="ml-auto text-sm underline-offset-4 hover:underline"
                >
                  Esqueceu sua senha?
                </a>
              </div>
              <Input
                id="senha"
                type="password"
                placeholder="Digite sua senha"
                required
              />
            </div>
          </form>
          <div className="mt-6">
            <Button type="submit" className="w-full">
              Conecte-se
            </Button>
            <Button variant="outline" type="button" className="w-full mt-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Entrar com Google
            </Button>
          </div>
          <CardDescription className="mt-4 text-center">
            Não tem uma conta?{" "}
            <a href="/registrar" className="underline-offset-4 hover:underline">
              Cadastre-se
            </a>
          </CardDescription>
        </CardContent>
      </Card>
    </main>
  );
}
