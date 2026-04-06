import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { email } = await request.json();

  console.log("[waitlist] Email recibido:", email);
  console.log("[waitlist] RESEND_API_KEY presente:", !!process.env.RESEND_API_KEY);
  console.log("[waitlist] NOTIFICATION_EMAIL:", process.env.NOTIFICATION_EMAIL);

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Email inválido" }, { status: 400 });
  }

  const notificationEmail = process.env.NOTIFICATION_EMAIL;
  if (!notificationEmail) {
    console.error("[waitlist] NOTIFICATION_EMAIL no definido");
    return NextResponse.json({ error: "Servidor no configurado" }, { status: 500 });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "ProfeAI <onboarding@resend.dev>",
      to: notificationEmail,
      subject: "🎉 Nuevo registro en la lista de espera de ProfeAI",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
          <h2 style="color: #4f46e5;">Nuevo interesado en ProfeAI</h2>
          <p>Alguien se ha apuntado a la lista de espera:</p>
          <p style="font-size: 18px; font-weight: bold; color: #1a1a2e;">${email}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 12px;">ProfeAI · Lista de espera</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", JSON.stringify(error));
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log("Email enviado, id:", data?.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error inesperado:", error);
    return NextResponse.json({ error: "Error al enviar notificación" }, { status: 500 });
  }
}
