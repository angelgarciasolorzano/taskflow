import { FastifyInstance } from "fastify";
import { listUsers, createUser } from "@/controllers";
import { CreateUserSchema } from "@/schemas";

export async function userRoute(fastify: FastifyInstance) {
  fastify.route({
    method: "GET",
    url: "/list-users",
    handler: listUsers
  });

  fastify.route({
    method: "POST",
    url: "/create-user",
    schema: CreateUserSchema,
    handler: createUser
  });
};