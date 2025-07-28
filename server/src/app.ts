import Fastify from "fastify";

import { PrismaClient } from "@/generated/prisma";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";

import { envPlugin, prismaPlugin } from "@/plugins";
import { userRoute } from "@/routes";
import { EnvVars } from "@/schemas";

declare module "fastify" {
  interface FastifyInstance {
    config: EnvVars;
    prisma: PrismaClient;
  }
};

export async function createApp() {
  const fastify = Fastify({ logger: true }).withTypeProvider<TypeBoxTypeProvider>();

  await fastify.register(envPlugin);
  await fastify.register(prismaPlugin);
  await fastify.register(userRoute);

  return fastify;
};