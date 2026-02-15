import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // 处理 CORS 预检请求
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { content, source_type, source_url, user_id } = await req.json()

    if (!content) {
      throw new Error('Content is required')
    }

    // 1. 调用 OpenAI 进行分析
    const openAiKey = Deno.env.get('OPENAI_API_KEY')
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo', // 或 gpt-4o-mini
        messages: [
          {
            role: 'system',
            content: '你是一个 AI 软件分析助手。请从用户提供的文本或链接中提取软件名称、功能简介和标签。输出格式必须为 JSON: { "name": "...", "description": "...", "tags": ["...", "..."] }。如果无法确定，请根据上下文推测。'
          },
          {
            role: 'user',
            content: content
          }
        ],
        response_format: { type: "json_object" }
      }),
    })

    const aiResult = await response.json()
    const softwareInfo = JSON.parse(aiResult.choices[0].message.content)

    // 2. 存入数据库
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { data, error } = await supabaseClient
      .from('softwares')
      .insert([
        {
          user_id: user_id,
          name: softwareInfo.name,
          description: softwareInfo.description,
          tags: softwareInfo.tags,
          source_url: source_url || content,
          source_type: source_type || 'web',
          status: 'todo'
        }
      ])
      .select()

    if (error) throw error

    return new Response(
      JSON.stringify({ success: true, data }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
