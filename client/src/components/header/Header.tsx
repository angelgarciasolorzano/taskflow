import { motion } from "motion/react";

import { Button } from "../ui/button";

function Header() {
  return (
    <header className="w-full p-2 text-white/90">
      <nav className="flex justify-between items-center max-w-4xl mx-auto my-2.5 border rounded-3xl py-2.5 px-6 border-gray-700 bg-white/1">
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
          <Button className="bg-white text-black/90 hover:bg-white/80 cursor-pointer">
            Iniciar sesion
          </Button>

          <Button className="bg-transparent border border-gray-500 text-white/90 cursor-pointer hover:bg-gray-500/20">
            Registrarse
          </Button>
        </motion.div>
      </nav>
    </header>
  );
}

export default Header;
