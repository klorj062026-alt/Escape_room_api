import z from "zod";

const bookingValidator = z.object({
  roomId: z.number().int().positive(),
  customerName: z.string().min(2),
  numberOfPlayers: z.number().int().positive(),
  bookingDate: z.coerce.date(),
});

export default bookingValidator;
