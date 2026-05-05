import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET() {
  try {
    const promisePool = mysqlPool.promise();
    const [rows] = await promisePool.query("SELECT * FROM global_chat ORDER BY created_at DESC LIMIT 20");
    return NextResponse.json(rows.reverse());
  } catch (error) {
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { username, message } = await request.json();
    const promisePool = mysqlPool.promise();
    await promisePool.query("INSERT INTO global_chat (username, message) VALUES (?, ?)", [username, message]);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Post failed" }, { status: 500 });
  }
}