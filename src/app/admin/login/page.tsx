import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  return (
    <main className="page-shell mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
      <div className="glass-panel w-full rounded-[2.5rem] p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-clay">Admin seguro</p>
        <h1 className="mt-4 font-display text-5xl text-foreground">Ingresar</h1>
        <form className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-2xl bg-white/80 px-4 py-4 outline-none"
          />
          <input
            type="password"
            placeholder="Contrasena"
            className="w-full rounded-2xl bg-white/80 px-4 py-4 outline-none"
          />
          <Button className="w-full">Entrar al panel</Button>
        </form>
      </div>
    </main>
  );
}
