"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSession,
  destroySession,
  passwordMatches,
  requireAdmin,
} from "@/lib/auth";
import { prisma } from "@/lib/db";
import { parseProjectForm, type FormState } from "@/lib/validate";

function refresh() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) {
    return {
      errors: {
        form: "Admin sign-in is not set up. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to your environment variables.",
      },
    };
  }
  if (!passwordMatches(String(fd.get("password") ?? ""))) {
    await new Promise((r) => setTimeout(r, 1000));
    return { errors: { form: "Wrong password." } };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

function saveError(e: unknown, state: FormState): FormState {
  if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
    return { ...state, errors: { slug: "That slug is already used by another project." } };
  }
  return {
    ...state,
    errors: { form: "Could not save. Check the database connection and try again." },
  };
}

export async function createProject(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const { data, state } = parseProjectForm(fd);
  if (!data) return state;
  try {
    const last = await prisma.project.aggregate({ _max: { position: true } });
    await prisma.project.create({
      data: { ...data, position: (last._max.position ?? -1) + 1 },
    });
  } catch (e) {
    return saveError(e, state);
  }
  refresh();
  redirect("/admin");
}

export async function updateProject(
  id: string,
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  await requireAdmin();
  const { data, state } = parseProjectForm(fd);
  if (!data) return state;
  try {
    await prisma.project.update({ where: { id }, data });
  } catch (e) {
    return saveError(e, state);
  }
  refresh();
  redirect("/admin");
}

export async function deleteProject(id: string): Promise<void> {
  await requireAdmin();
  await prisma.project.delete({ where: { id } }).catch(() => undefined);
  refresh();
}

export async function toggleProject(id: string): Promise<void> {
  await requireAdmin();
  const p = await prisma.project.findUnique({ where: { id }, select: { published: true } });
  if (!p) return;
  await prisma.project.update({ where: { id }, data: { published: !p.published } });
  refresh();
}

export async function moveProject(id: string, dir: "up" | "down"): Promise<void> {
  await requireAdmin();
  const rows = await prisma.project.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  const i = rows.findIndex((r) => r.id === id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= rows.length) return;
  [rows[i], rows[j]] = [rows[j], rows[i]];
  await prisma.$transaction(
    rows.map((r, idx) =>
      prisma.project.update({ where: { id: r.id }, data: { position: idx } }),
    ),
  );
  refresh();
}
