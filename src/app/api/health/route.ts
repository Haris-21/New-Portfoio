import { NextResponse } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
    try {
        await db.execute(sql`SELECT 1`);
        return NextResponse.json(
            { status: "ok", db: "connected" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Healthcheck DB error:", error);
        return NextResponse.json(
            { status: "error", db: "disconnected" },
            { status: 500 }
        );
    }
}