import { ticketSchema } from "./ticketSchema";

const valid = {
  title: "Printer broken",
  description: "The printer shows a paper jam error.",
  priority: "high",
};

describe("ticketSchema", () => {
  it("accepts a valid ticket", () => {
    expect(ticketSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a short title", () => {
    expect(ticketSchema.safeParse({ ...valid, title: "Bug" }).success).toBe(false);
  });
  it("rejects a wrong priority", () => {
    expect(ticketSchema.safeParse({ ...valid, priority: "urgent" }).success).toBe(false);
  });
});