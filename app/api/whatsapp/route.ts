import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { phone, message } = await req.json()

  try {
    const res = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: process.env.WA_TOKEN as string,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        target: phone,
        message
      })
    })

    const data = await res.json()

    return NextResponse.json({
      success: true,
      data
    })

  } catch (err) {
    return NextResponse.json({
      success: false,
      error: err
    })
  }
}