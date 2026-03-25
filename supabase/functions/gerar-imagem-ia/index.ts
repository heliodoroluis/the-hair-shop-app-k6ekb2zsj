import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import { corsHeaders } from '../_shared/cors.ts'

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { prompt, aspect_ratio = '1:1' } = await req.json()
    if (!prompt) throw new Error('Prompt é obrigatório')

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY') || Deno.env.get('Openai_Api_key')
    if (!OPENAI_API_KEY) {
      throw new Error(
        'A chave da OpenAI não está configurada. Adicione a variável OPENAI_API_KEY aos Secrets do projeto.',
      )
    }

    let size = '1024x1024'
    if (aspect_ratio === '16:9') {
      size = '1792x1024'
    }

    const res = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt,
        n: 1,
        size,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error(
          'A chave da OpenAI configurada é inválida. Verifique os Secrets do projeto.',
        )
      }
      throw new Error(data.error?.message || 'Erro ao comunicar com a OpenAI')
    }

    const imageUrl = data.data[0].url

    return new Response(JSON.stringify({ url: imageUrl }), {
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
