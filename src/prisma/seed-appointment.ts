import { PrismaClient, ServiceType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.findUnique({
    where: {
      email: 'ar@gmail.com'
    }
  });

  if (!user) {
    throw new Error('User not found');
  }

  const vehicles = await prisma.vehicle.findMany({
    where: {
      ownerId: user.id
    },
    select: {
      id: true,
      appointments: {
        select: { id: true },
        take: 1
      }
    }
  });

  let createdCount = 0;

  for (const [index, vehicle] of vehicles.entries()) {
    // Skip vehicles that already have an appointment
    if (vehicle.appointments.length > 0) {
      continue;
    }

    await prisma.appointments.create({
      data: {
        vehicleId: vehicle.id,
        serviceType: ServiceType.GENERAL_SERVICE,
        scheduledDate: new Date(
          Date.now() + (index + 1) * 24 * 60 * 60 * 1000
        ),
        estimatedCost: 2500,
        serviceCentre: 'Pune Auto Care',
        notes: 'Seeded test appointment'
      }
    });

    createdCount++;
  }

  console.log(`${createdCount} appointments created`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
