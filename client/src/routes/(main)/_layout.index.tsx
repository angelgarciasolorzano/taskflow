import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

import ShinyText from "@/blocks/TextAnimations/ShinyText/ShinyText";

export const Route = createFileRoute("/(main)/_layout/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center text-white">
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-center text-6xl font-bold">
          Bienvenido a <ShinyText text="Taskflow" disabled={false} speed={2} />
        </h1>

        <h2 className="mt-1.5 text-center text-gray-300">
          Una aplicación de gestión de proyecto para el trabajo en equipo.
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, filter: "blur(2px)", scale: 0.8 }}
        animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 1 }}
        className="mt-8 max-w-2xl text-center text-gray-200"
      >
        Con Taskflow, puedes gestionar tus tareas y proyectos de manera eficiente y organizada, sin
        importar la ubicación geográfica o la disponibilidad de los recursos.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-6"
      >
        <Button className="cursor-pointer bg-white text-black/90 hover:bg-white/80">
          Comenzar
          <ArrowRight className="h-4 w-4" />
        </Button>
      </motion.div>
    </div>
  );
}
