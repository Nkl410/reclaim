import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête invalide." }, { status: 400 });
  }

  const { nom, entreprise, email, tache } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof nom !== "string" ||
    !nom.trim() ||
    typeof entreprise !== "string" ||
    !entreprise.trim() ||
    typeof email !== "string" ||
    !EMAIL_RE.test(email) ||
    typeof tache !== "string" ||
    !tache.trim()
  ) {
    return NextResponse.json({ error: "Champs manquants ou invalides." }, { status: 400 });
  }

  console.log("Nouvelle demande de devis Reclaim:", { nom, entreprise, email, tache });

  return NextResponse.json({ ok: true });
}
