// app/api/waitlist/route.js
import { db } from "../../lib/db";

export async function POST(req) {
  const { email, phone } = await req.json();

  try {
    await db("waitlist").insert({ email, phone });
    return new Response(
      JSON.stringify({ message: "Successfully added to waitlist!" }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ message: "Error adding to waitlist." }),
      { status: 500 }
    );
  }
}
