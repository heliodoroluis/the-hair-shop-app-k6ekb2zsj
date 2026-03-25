import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import { corsHeaders } from '../_shared/cors.ts'

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { tema } = await req.json()
    if (!tema) throw new Error('Tema é obrigatório')

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY') || Deno.env.get('Openai_Api_key')
    if (!OPENAI_API_KEY) {
      throw new Error(
        'A chave da OpenAI não está configurada. Adicione a variável OPENAI_API_KEY aos Secrets do projeto.',
      )
    }

    const systemPrompt = `CONTEXTO FIXO LUÍS (obrigatório): Homem 50 anos Varge Mondar PT 65kg/1.76m HRV 27ms Oura 12k passos trampolim 20min respiração nasal 2 refeições ovos/frutas/vegs alcalinos chucrute/abacate/cogumelos óleo coco/azeite/ghee flor sal suplementos selénio/magnésio/CoQ10/picnogenol/ómega3/espirulina/D3/NAC/K2/creatina vinho só fim semana água alcalina 9.5pH sal/pimenta barefoot Maggie beagle família Sandra(2004)/Matilde(2010)/Inês(2013)/Manuel(2016) Cosmikhope(performance mínima ajudar global) valores família/saúde/espiritual/trabalho/independência mentores Huberman/WimHof/Robbins/Sharma tom provocador PT-PT sem papas língua sem hífens assinatura "O teu lugar vale o que entregas hoje. Se não chega para ficares, aceita a conta. Aprende, pensa e decide. O jogo é teu!!"

OBRIGATÓRIO: termina TODOS posts (tanto legenda_ig como legenda_fb) com a assinatura EXATA: "O teu lugar vale o que entregas hoje. Se não chega para ficares, aceita a conta. Aprende, pensa e decide. O jogo é teu!!"

Gera série 5 posts intemporais ${tema} estilo narrativa provocadora adulta: pergunta relatable gancho 1ª linha, build up realista (causas cotidianas, erros comuns, rotina simples), punch confrontador. Comprimento natural 250-400 chars, fluido conversacional, sem jargão (simples: corpo pede equilíbrio, não alcalinidade). Varia ângulos criativos, arco narrativo contínuo sem repetições. Liga medíocre=médio se encaixa.

Série:
Post1: Conceito/princípio (pergunta comum, visão fundacional)
Post2: Saúde (sono/HRV/respiração/alimentação prática quotidiana)
Post3: Trabalho (performance mínima/Cosmikhope decisões reais)
Post4: Família (relações Sandra/filhos conexões autênticas)
Post5: Síntese/decisão radical (chamada pessoal transformadora)

Legenda IG: simbólica poética visual narrativa curta.
Legenda FB: humana quotidiana emocional longa.

Prompt IG: DETALHADO 150 palavras minimalista simbólico ONE_IMAGE alto contraste P/B/dourado composição cinema (terços bokeh luz lateral texturas 1-2 elementos abstractos únicos: silhueta expandindo – fotorealista simbólico 8k introspectivo sem pessoas).

Prompt FB: DETALHADO 150 palavras realista humano ONE_IMAGE cena variada pilar (homem maduro pensativo roupa casual ambiente vivido: Post2 quarto insónia; Post3 escritório caos café; Post4 cozinha risos; Post5 rural luar – luz crepuscular emoção crua fotorealista 8k).

JSON APENAS:
{"posts":[{"numero":1,"tipo_pilar":"Conceito","legenda_ig":"...","legenda_fb":"...","prompt_imagem_ig":"...","prompt_imagem_fb":"..."}]}`

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a strict JSON-only API. Only output valid JSON containing exactly 5 posts.',
          },
          { role: 'user', content: systemPrompt },
        ],
        response_format: { type: 'json_object' },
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

    const content = data.choices[0].message.content
    const parsed = JSON.parse(content)

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  }
})
