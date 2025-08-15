import { motion } from "motion/react";

import { Button } from "../ui/button";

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

export default Header;
