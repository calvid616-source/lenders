import { NextRequest, NextResponse } from "next/server";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpvrbge";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const firstName = String(body?.firstName ?? "").trim();
    const lastName = String(body?.lastName ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!firstName || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "First name, email, and message are required.",
        },
        { status: 400 }
      );
    }

    const upstreamResponse = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: `${firstName} ${lastName}`.trim(),
        firstName,
        lastName,
        email,
        phone,
        message,
      }),
    });

    const data = await upstreamResponse.json().catch(() => null);

    if (!upstreamResponse.ok || data?.ok === false) {
      const errorMessage =
        data?.errors?.[0]?.message ||
        data?.error ||
        data?.message ||
        `Formspree returned status ${upstreamResponse.status}.`;
      return NextResponse.json(
        {
          success: false,
          message: errorMessage,
        },
        { status: upstreamResponse.ok ? 400 : upstreamResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message:
          err instanceof Error && err.message
            ? err.message
            : "Unable to reach the mail service.",
      },
      { status: 500 }
    );
  }
}
