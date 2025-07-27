import chalk from "chalk";

import { createApp } from "./app";

const bootstrap = async () => {
  const fastify = await createApp();
  
  fastify.listen({ 
    port: fastify.config.PORT, 
    host: "127.0.0.1" 
  }, (err, address) => {
    if (err) {
      fastify.log.error(err);
      process.exit(1);
    };

    console.log(chalk.green(`Servidor corriendo en el puerto ${address}`));
  });
};

bootstrap();