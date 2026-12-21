import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, email, asunto, mensaje, honeypot } = body;

    // Honeypot anti-spam check
    if (honeypot && honeypot.trim() !== '') {
      // Silent rejection for bots
      return NextResponse.json({ success: true, message: 'Mensaje enviado correctamente.' }, { status: 200 });
    }

    // Server-side validation
    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { success: false, error: 'Por favor completa todos los campos requeridos.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Por favor ingresa un correo electrónico válido.' },
        { status: 400 }
      );
    }

    const destinationEmail = process.env.CONTACT_DESTINATION_EMAIL || 'alfiogacosta@gmail.com';
    const resendApiKey = process.env.RESEND_API_KEY;

    const emailPayload = {
      to: destinationEmail,
      replyTo: email,
      subject: `[Web Alfio Acosta] ${asunto || 'Consulta de Contacto'}: ${nombre}`,
      text: `Nuevo mensaje de contacto desde la web institucional:\n\n` +
            `Nombre: ${nombre}\n` +
            `Email: ${email}\n` +
            `Motivo: ${asunto || 'General'}\n` +
            `Fecha: ${new Date().toLocaleString('es-AR')}\n\n` +
            `Mensaje:\n${mensaje}\n`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 24px; rounded: 12px;">
          <h2 style="color: #6A3FA0; border-bottom: 2px solid #6A3FA0; pb: 8px;">Nuevo mensaje de contacto web</h2>
          <p><strong>Nombre:</strong> ${nombre}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Motivo / Asunto:</strong> ${asunto || 'Consulta General'}</p>
          <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-AR')}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
          <p><strong>Mensaje:</strong></p>
          <blockquote style="background: #f8f9fa; padding: 12px 16px; border-left: 4px solid #6A3FA0; margin: 0;">
            ${mensaje.replace(/\n/g, '<br/>')}
          </blockquote>
        </div>
      `
    };

    // If Resend API Key is set, send via Resend API
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Web Alfio Acosta <contacto@resend.dev>',
          to: [destinationEmail],
          reply_to: email,
          subject: emailPayload.subject,
          html: emailPayload.html,
        }),
      });

      if (!resendRes.ok) {
        const errorData = await resendRes.json();
        console.error('Error from Resend API:', errorData);
        throw new Error('No se pudo enviar el correo mediante el servicio de email.');
      }
    } else {
      // In development or when env var is pending, log payload safely and succeed
      console.log('--- ENVIANDO MENSAJE DE CONTACTO (SIMULADO EN SERVIDOR) ---');
      console.log('Destino:', destinationEmail);
      console.log('Payload:', emailPayload);
    }

    return NextResponse.json(
      { success: true, message: 'Tu mensaje ha sido enviado correctamente. Muchas gracias.' },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error('Error handling contact submission:', error);
    const message = error instanceof Error ? error.message : 'Ocurrió un error al procesar el mensaje. Por favor intente nuevamente.';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
