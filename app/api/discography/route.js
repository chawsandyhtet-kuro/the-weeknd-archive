import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET() {
  try {
    const promisePool = mysqlPool.promise();
    const [rows] = await promisePool.query("SELECT * FROM discography ORDER BY id DESC");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, album, coverimage, release_year, description, created_by, rating, spotify_url } = await request.json();
    const promisePool = mysqlPool.promise();
    const [result] = await promisePool.query(
      "INSERT INTO discography (title, album, coverimage, release_year, description, created_by, rating, spotify_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [title, album, coverimage, release_year, description || null, created_by, rating || 5, spotify_url || null]
    );
    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    return NextResponse.json({ error: "Insert failed" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { id, title, album, coverimage, release_year, description, rating, spotify_url, username } = await request.json();
    const promisePool = mysqlPool.promise();
    const [result] = await promisePool.query(
      "UPDATE discography SET title=?, album=?, coverimage=?, release_year=?, description=?, rating=?, spotify_url=? WHERE id=? AND created_by=?",
      [title, album, coverimage, release_year, description, rating, spotify_url, id, username]
    );
    if (result.affectedRows > 0) return NextResponse.json({ success: true });
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const username = searchParams.get("username");
    const promisePool = mysqlPool.promise();
    const [result] = await promisePool.query("DELETE FROM discography WHERE id = ? AND created_by = ?", [id, username]);
    if (result.affectedRows > 0) return NextResponse.json({ success: true });
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}