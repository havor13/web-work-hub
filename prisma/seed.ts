import { PrismaClient } from "@prisma/client";
import { projects } from "../data/projects";

const prisma = new PrismaClient();

async function main() {
  for (const [i, p] of projects.entries()) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        description: p.description,
        tech: p.tech,
        live: p.live,
        source: p.source,
        thumb: p.thumb,
        image: p.image ?? null,
        position: i,
      },
    });
  }
  console.log(`Seeded ${projects.length} projects.`);
}

main().finally(() => prisma.$disconnect());
