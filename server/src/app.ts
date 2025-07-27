import Fastify from "fastify";

import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { envPlugin } from "@/plugins";
import { EnvVars } from "@/schemas";

declare module "fastify" {
  interface FastifyInstance {
    config: EnvVars;
  }
};

export async function createApp() {
  const fastify = Fastify({ logger: true }).withTypeProvider<TypeBoxTypeProvider>();

  await fastify.register(envPlugin);

  return fastify;
};