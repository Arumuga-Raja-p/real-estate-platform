import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { assertOwnership } from "./property.service";
import { BadRequestError, ConflictError, NotFoundError } from "../utils/errors";

const senderSelect = { select: { id: true, name: true } };
const propertyPreviewSelect = {
  select: {
    id: true,
    title: true,
    city: true,
    locality: true,
    price: true,
    images: { take: 1, orderBy: { order: "asc" as const } },
  },
};

export async function createInquiry(senderId: string, propertyId: string, message: string) {
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property || property.status !== "ACTIVE") {
    throw new NotFoundError("Property not found");
  }
  if (property.userId === senderId) {
    throw new BadRequestError("You can't send an inquiry on your own property");
  }

  try {
    return await prisma.inquiry.create({
      data: { propertyId, senderId, message },
      include: { sender: senderSelect },
    });
  } catch (err) {
    // The @@unique([propertyId, senderId]) constraint (Module 3) is the
    // real source of truth for "one inquiry per buyer per listing" - this
    // just translates Prisma's raw constraint violation into a clean 409
    // instead of leaking a Postgres error to the client.
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      throw new ConflictError("You've already sent an inquiry for this property");
    }
    throw err;
  }
}

export async function listPropertyInquiries(ownerId: string, propertyId: string) {
  await assertOwnership(propertyId, ownerId);
  return prisma.inquiry.findMany({
    where: { propertyId },
    include: { sender: senderSelect },
    orderBy: { createdAt: "desc" },
  });
}

export async function listMyInquiries(senderId: string) {
  return prisma.inquiry.findMany({
    where: { senderId },
    include: { property: propertyPreviewSelect },
    orderBy: { createdAt: "desc" },
  });
}

// Distinct from listPropertyInquiries (Module 9, scoped to one property the
// caller owns) - this is the dashboard's "all leads across my portfolio"
// view, filtered through the Property relation rather than a direct
// ownerId column on Inquiry (there isn't one; ownership is transitive
// through the property).
export async function listReceivedInquiries(ownerId: string) {
  return prisma.inquiry.findMany({
    where: { property: { userId: ownerId } },
    include: { sender: senderSelect, property: propertyPreviewSelect },
    orderBy: { createdAt: "desc" },
  });
}
