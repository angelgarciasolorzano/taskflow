import { Outlet, createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib";

export const Route = createFileRoute("/(main)/_layout")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center",
        "h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"
      )}
    >
      <Header />
      <Outlet />
    </div>
  );
}

function Header() {
  return (
    <header className="w-full p-2 text-white/90">
      <nav className="mx-auto my-2.5 flex max-w-4xl items-center justify-between rounded-3xl border border-gray-700 bg-white/1 px-6 py-2.5">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span>TaskFlow</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex gap-4"
        >
          <Button className="cursor-pointer bg-white text-black/90 hover:bg-white/80">
            Iniciar sesion
          </Button>

          <Button className="cursor-pointer border border-gray-500 bg-transparent text-white/90 hover:bg-gray-500/20">
            Registrarse
          </Button>
        </motion.div>
      </nav>
    </header>
  );
}
