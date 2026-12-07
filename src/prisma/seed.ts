
import { PrismaClient, FuelType } from '@prisma/client';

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

  const vehicles = [
    { registrationNumber: 'MH12AB1011', make: 'Honda', model: 'City', manufacturingYear: 2022, fuelType: FuelType.PETROL, currentOdometer: 15000 },
    { registrationNumber: 'MH12AB1012', make: 'Hyundai', model: 'Creta', manufacturingYear: 2023, fuelType: FuelType.DIESEL, currentOdometer: 12000 },
    { registrationNumber: 'MH12AB1013', make: 'Tata', model: 'Nexon', manufacturingYear: 2021, fuelType: FuelType.ELECTRIC, currentOdometer: 20000 },
    { registrationNumber: 'MH12AB1014', make: 'Maruti', model: 'Swift', manufacturingYear: 2020, fuelType: FuelType.PETROL, currentOdometer: 30000 },
    { registrationNumber: 'MH12AB1015', make: 'Toyota', model: 'Innova', manufacturingYear: 2022, fuelType: FuelType.DIESEL, currentOdometer: 18000 },
    { registrationNumber: 'MH12AB1016', make: 'Kia', model: 'Seltos', manufacturingYear: 2023, fuelType: FuelType.PETROL, currentOdometer: 10000 },
    { registrationNumber: 'MH12AB1017', make: 'Mahindra', model: 'XUV700', manufacturingYear: 2022, fuelType: FuelType.DIESEL, currentOdometer: 22000 },
    { registrationNumber: 'MH12AB1018', make: 'Renault', model: 'Kwid', manufacturingYear: 2021, fuelType: FuelType.CNG, currentOdometer: 25000 },
    { registrationNumber: 'MH12AB1019', make: 'Honda', model: 'Amaze', manufacturingYear: 2024, fuelType: FuelType.PETROL, currentOdometer: 5000 },
    { registrationNumber: 'MH12AB1020', make: 'Tata', model: 'Punch', manufacturingYear: 2023, fuelType: FuelType.CNG, currentOdometer: 8000 }
  ];

  const result = await prisma.vehicle.createMany({
    data: vehicles.map(vehicle => ({
      ...vehicle,
      ownerId: user.id
    }))
  });

  console.log(`${result.count} vehicles created`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
