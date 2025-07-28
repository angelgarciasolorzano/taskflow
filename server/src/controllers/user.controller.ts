import { FastifyRequest, FastifyReply } from "fastify";
import { CreateUserSchema } from "@/schemas";
import { FastifyReplyTypeBox, FastifyRequestTypeBox } from "@/types";

export async function listUsers(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const users = await request.server.prisma.user.findMany();

  const userListResponse = users.map((data) => {
    const { password, ...user } = data;
    return user;
  });

  return reply.status(200).send({
    message: "Lista de usuarios obtenida correctamente",
    users: userListResponse
  });
};

export async function createUser(
  request: FastifyRequestTypeBox<typeof CreateUserSchema>, 
  reply: FastifyReplyTypeBox<typeof CreateUserSchema>
) {
  const { email, password, name, lastName, } = request.body;

  const user = await request.server.prisma.user.create({
    data: {
      email,
      password,
      name,
      lastName
    }
  });

  return reply.status(201).send({
    id: user.id,
    email: user.email,
    name: user.name,
    lastName: user.lastName
  });
};