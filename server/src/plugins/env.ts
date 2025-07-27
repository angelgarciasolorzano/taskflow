import fastifyEnv from "@fastify/env";
import fastifyPlugin from "fastify-plugin";

import { FastifyInstance } from "fastify";
import { EnvSchema } from "@/schemas";

async function registerEnv(fastify: FastifyInstance) {
  fastify.register(fastifyEnv, {
    confKey: "config",
    schema: EnvSchema,
    dotenv: true,
    data: process.env
  });
};

export default fastifyPlugin(registerEnv);