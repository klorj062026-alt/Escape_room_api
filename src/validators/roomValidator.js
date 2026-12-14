import z from "zod";

const roomValidator = z.object({
  name: z.string().min(2),
  description: z.string().min(1),
  difficulty: z.number().int().min(1).max(5),
  duration: z.number().positive(),
  maxPlayers: z.number().positive().int(),
});

export default roomValidator;
