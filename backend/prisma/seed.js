import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const defects = [
  "Under Cut",
  "Flash",
  "Blister",
  "H.V.S.V",
  "Rusty",
  "Ex Fetting",
  "Dent",
  "Bend",
  "P.D",
  "H.T.M",
  "Pin Hole",
  "Non Feling",
  "Overflow",
  "Oil Mark",
  "Lint",
  "Less Paint",
  "F.M",
  "M3 No Go Part",
  "Pain in Tread",
  "Rough Texture",
  "Gate Random"
]

const machines = [
  { machineCode: "MCH-001", machineName: "Assembly Line A", status: "active" },
  { machineCode: "MCH-002", machineName: "Assembly Line B", status: "active" },
  { machineCode: "MCH-003", machineName: "Painting Station", status: "active" },
  { machineCode: "MCH-004", machineName: "Quality Check", status: "active" },
  { machineCode: "MCH-005", machineName: "Packaging Unit", status: "maintenance" },
]

async function main() {
  console.log('Starting seed...')

  // Seed defects
  for (const defectName of defects) {
    await prisma.defect.upsert({
      where: { name: defectName },
      update: {},
      create: {
        name: defectName,
        category: 'General'
      }
    })
  }
  console.log(`Seeded ${defects.length} defects`)

  // Seed machines
  for (const machine of machines) {
    await prisma.machine.upsert({
      where: { machineCode: machine.machineCode },
      update: {},
      create: machine
    })
  }
  console.log(`Seeded ${machines.length} machines`)

  console.log('Seed completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
