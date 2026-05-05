import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function POST(request) {
  const { action, username, password } = await request.json();
  const promisePool = mysqlPool.promise();

  if (action === "login") {
    const [rows] = await promisePool.query("SELECT * FROM users WHERE username = ? AND password = ?", [username, password]);
    return rows.length > 0 ? NextResponse.json({ success: true }) : NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
  }

  if (action === "signup") {
    try {
      await promisePool.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, password]);
      return NextResponse.json({ success: true });
    } catch (e) {
      return NextResponse.json({ success: false, message: "Username taken" }, { status: 400 });
    }
  }
}