import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

import ShinyText from "@/blocks/TextAnimations/ShinyText/ShinyText";

function Home() {
  return (
    <div className="flex flex-col justify-center items-center flex-1 w-full text-white">
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl font-bold text-center">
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
        className="mt-8 text-center text-gray-200 max-w-2xl"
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
        <Button className="bg-white text-black/90 hover:bg-white/80 cursor-pointer">
          Comenzar
          <ArrowRight className="h-4 w-4" />
        </Button>
      </motion.div>
    </div>
  );
}

export default Home;
