import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const songId = searchParams.get("songId"); // This MUST match the frontend call
    
    if (!songId) {
      return NextResponse.json({ error: "Missing songId" }, { status: 400 });
    }

    const promisePool = mysqlPool.promise();
    const [rows] = await promisePool.query(
      "SELECT * FROM comments WHERE song_id = ? ORDER BY created_at DESC", 
      [songId]
    );
    
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { songId, username, text } = await request.json();
    const promisePool = mysqlPool.promise();
    await promisePool.query(
      "INSERT INTO comments (song_id, username, comment_text) VALUES (?, ?, ?)", 
      [songId, username, text]
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to post" }, { status: 500 });
  }
}