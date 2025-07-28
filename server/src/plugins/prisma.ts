import fastifyPlugin from "fastify-plugin";

import { PrismaClient } from "@/generated/prisma";
import { FastifyInstance } from "fastify";

const prisma = new PrismaClient();

const prismaPlugin = async (fastify: FastifyInstance) => {
  await prisma.$connect();
  
  fastify.decorate("prisma", prisma);

  fastify.addHook("onClose", async () => {
    await prisma.$disconnect();
  });
};

export default fastifyPlugin(prismaPlugin, { name: "prisma" });