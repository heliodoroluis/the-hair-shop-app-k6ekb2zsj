import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import { corsHeaders } from '../_shared/cors.ts'
import { createClient } from 'jsr:@supabase/supabase-js@2'

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { email } = await req.json()
    if (!email) throw new Error('Email é obrigatório')

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')
    const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      throw new Error('Faltam variáveis de ambiente do Supabase')
    }
    if (!RESEND_API_KEY) {
      throw new Error('A variável RESEND_API_KEY não está configurada')
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

    // Buscar configurações ativas para o e-mail de boas-vindas
    const { data: configs, error: configError } = await supabase
      .from('lh_site_configuracoes')
      .select('chave, valor')
      .in('chave', ['email_boas_vindas_assunto', 'email_boas_vindas_corpo'])

    if (configError) throw configError

    const assuntoConfig = configs?.find((c: any) => c.chave === 'email_boas_vindas_assunto')
    const corpoConfig = configs?.find((c: any) => c.chave === 'email_boas_vindas_corpo')

    const subject = assuntoConfig?.valor || 'Bem-vindo à jornada'
    const bodyText = corpoConfig?.valor || 'Olá! Obrigado por te juntares.'

    const bodyHtml = `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; line-height: 1.6; color: #111;">
      <p>${bodyText.replace(/\n/g, '<br/>')}</p>
      <br/><br/>
      <hr style="border: 0; border-bottom: 1px solid #eaeaea; margin: 30px 0;" />
      <p style="font-size: 12px; color: #666; text-align: center;">
        Se mudares de ideias, podes cancelar a tua subscrição a qualquer momento: <a href="https://www.luisheliodoro.com/unsubscribe" style="color: #666; text-decoration: underline;">https://www.luisheliodoro.com/unsubscribe</a>
      </p>
    </div>`

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Luís Heliodoro <geral@luisheliodoro.com>',
        to: [email],
        subject: subject,
        html: bodyHtml,
      }),
    })

    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.message || 'Erro ao enviar email através do Resend')
    }

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
