import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import { corsHeaders } from '../_shared/cors.ts'
import { createClient } from 'npm:@supabase/supabase-js@2'

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  let massEmailId: string | null = null
  let supabaseClient: any = null

  try {
    const bodyReq = await req.json()
    massEmailId = bodyReq.mass_email_id

    if (!massEmailId) throw new Error('ID do envio é obrigatório')

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')
    const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !RESEND_API_KEY) {
      throw new Error('Variáveis de ambiente em falta')
    }

    const authHeader = req.headers.get('Authorization')
    if (!authHeader) throw new Error('Autorização em falta')

    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    })

    // Fetch the mass email record
    const { data: massEmail, error: meError } = await supabaseClient
      .from('lh_site_mass_emails')
      .select('*')
      .eq('id', massEmailId)
      .single()

    if (meError || !massEmail) throw new Error('Registo de envio não encontrado')

    // Update status to sending
    await supabaseClient
      .from('lh_site_mass_emails')
      .update({ status: 'sending' })
      .eq('id', massEmailId)

    // Fetch active subscribers
    const { data: subscribers, error: subError } = await supabaseClient
      .from('lh_site_newsletter_subscritores')
      .select('email')
      .eq('estado', 'ativo')
      .not('email', 'is', null)
      .neq('email', '')

    if (subError) throw subError

    if (!subscribers || subscribers.length === 0) {
      await supabaseClient
        .from('lh_site_mass_emails')
        .update({ status: 'completed', recipient_count: 0, success_count: 0, failure_count: 0 })
        .eq('id', massEmailId)
      return new Response(JSON.stringify({ message: 'Sem subscritores para enviar' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const subject = massEmail.subject
    const bodyHtml = `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; line-height: 1.6; color: #111;">
      <p>${massEmail.body.replace(/\n/g, '<br/>')}</p>
      <br/><br/>
      <hr style="border: 0; border-bottom: 1px solid #eaeaea; margin: 30px 0;" />
      <p style="font-size: 12px; color: #666; text-align: center;">
        Se mudares de ideias, podes cancelar a tua subscrição a qualquer momento: <a href="https://www.luisheliodoro.com/unsubscribe" style="color: #666; text-decoration: underline;">https://www.luisheliodoro.com/unsubscribe</a>
      </p>
    </div>`

    // Prepare Resend Batch API
    const batchSize = 100
    let successCount = 0
    let failureCount = 0

    for (let i = 0; i < subscribers.length; i += batchSize) {
      const batch = subscribers.slice(i, i + batchSize)
      const emails = batch.map((sub: any) => ({
        from: 'Luís Heliodoro <geral@luisheliodoro.com>',
        to: [sub.email],
        subject: subject,
        html: bodyHtml,
      }))

      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify(emails),
      })

      if (res.ok) {
        successCount += batch.length
      } else {
        failureCount += batch.length
      }
    }

    const finalStatus = failureCount > 0 && successCount === 0 ? 'failed' : 'completed'

    await supabaseClient
      .from('lh_site_mass_emails')
      .update({
        status: finalStatus,
        recipient_count: subscribers.length,
        success_count: successCount,
        failure_count: failureCount,
      })
      .eq('id', massEmailId)

    return new Response(
      JSON.stringify({
        success: true,
        success_count: successCount,
        failure_count: failureCount,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  } catch (error: any) {
    if (massEmailId && supabaseClient) {
      await supabaseClient
        .from('lh_site_mass_emails')
        .update({ status: 'failed' })
        .eq('id', massEmailId)
    }
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
