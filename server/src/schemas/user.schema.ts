import { Type, Static } from "@sinclair/typebox";

const UserSchema = Type.Object({
  id: Type.Integer(),
  email: Type.String({ format: "email", maxLength: 30, minLength: 3 }),
  password: Type.String({ minLength: 2, maxLength: 100 }),
  name: Type.String({ maxLength: 50 }),
  lastName: Type.Optional(Type.Union([
    Type.String({ maxLength: 50 }),
    Type.Null()
  ]))
});

export const CreateUserSchema = {
  body: Type.Omit(UserSchema, ["id"]),
  response: {
    201: Type.Omit(UserSchema, ["password"])
  }
};

export type User = Static<typeof UserSchema>;
export type UserCreate = Omit<User, "id">;