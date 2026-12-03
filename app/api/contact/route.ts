import { NextResponse } from "next/server"

const TARGET_EMAIL = "tifliachmad@gmail.com"

interface ContactPayload {
  name?: string
  email?: string
  topic?: string
  message?: string
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload
    const name = body.name?.trim() ?? ""
    const email = body.email?.trim() ?? ""
    const topic = body.topic?.trim() || "Pesan Portfolio"
    const message = body.message?.trim() ?? ""

    if (!name || !email || message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Data form tidak lengkap." },
        { status: 400 }
      )
    }

    // Option 1: Web3Forms (if WEB3FORMS_ACCESS_KEY is configured in .env.local)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY
    if (web3Key) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Portfolio] ${topic} — dari ${name}`,
          from_name: name,
          email,
          message: `Topik: ${topic}\n\n${message}`,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        success?: boolean
        message?: string
      } | null

      if (!res.ok || !data?.success) {
        return NextResponse.json(
          { ok: false, error: data?.message || "Web3Forms gagal mengirim." },
          { status: 502 }
        )
      }
      return NextResponse.json({ ok: true })
    }

    // Option 2: FormSubmit server-side forward
    const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://achmadtifli-web.github.io",
        Referer: "https://achmadtifli-web.github.io/",
      },
      body: JSON.stringify({
        name,
        email,
        topic,
        message,
        _subject: `[Portfolio] ${topic} — dari ${name}`,
        _captcha: "false",
        _template: "table",
      }),
    })

    const data = (await res.json().catch(() => null)) as {
      success?: string | boolean
      message?: string
    } | null

    if (!res.ok || data?.success === false || data?.success === "false") {
      return NextResponse.json(
        {
          ok: false,
          error:
            data?.message ||
            "FormSubmit membutuhkan aktivasi atau menolak request.",
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: "Terjadi gangguan koneksi ke layanan email." },
      { status: 500 }
    )
  }
}
