import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/guard";
import { AppError } from "@/lib/auth/result";

export default async function AdminPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (!(error instanceof AppError)) throw error;
    notFound();
  }
}
