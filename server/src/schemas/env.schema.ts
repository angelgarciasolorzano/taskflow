import { Type } from "@sinclair/typebox";

export const EnvSchema = Type.Object({
  PORT: Type.Number({ default: 3000 })
});

export type EnvVars = typeof EnvSchema.static;