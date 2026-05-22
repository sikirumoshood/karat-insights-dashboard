import { prisma } from "../src/lib/prisma";

afterAll(async () => {
  await prisma.user.deleteMany();
  await prisma.$disconnect();
});

it("reads users from the user table", async () => {
  await prisma.user.create({ data: { email: "test@example.com", name: "Test User" } });

  const users = await prisma.user.findMany({ where: { email: "test@example.com" } });

  expect(users).toHaveLength(1);
  expect(users[0].email).toBe("test@example.com");
  expect(users[0].name).toBe("Test User");
});
