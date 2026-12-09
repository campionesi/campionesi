import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: Request) {
  try {
    const { nome, cognome, email, telefono, messaggio } = await req.json()
    const [sNome, sCognome, sEmail, sTelefono, sMessaggio] = [nome, cognome, email, telefono, messaggio].map(
      (v: unknown) => escapeHtml(String(v ?? ''))
    )

    await resend.emails.send({
      from: 'Campionesi <noreply@campionesi.com>',
      to: 'info@campionesi.com',
      subject: `Nuova richiesta da ${sNome} ${sCognome}`,
      html: `
        <h2>Nuova richiesta di contatto</h2>
        <p><strong>Nome:</strong> ${sNome} ${sCognome}</p>
        <p><strong>Email:</strong> ${sEmail}</p>
        <p><strong>Telefono:</strong> ${sTelefono || 'non fornito'}</p>
        <p><strong>Messaggio:</strong></p>
        <p>${sMessaggio}</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Errore invio email' }, { status: 500 })
  }
}
