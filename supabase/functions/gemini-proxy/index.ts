import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization header" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");

    if (!geminiApiKey) {
      return new Response(
        JSON.stringify({ error: "Server GEMINI_API_KEY is not configured in Supabase secrets" }),
        { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized user session" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { prompt, systemPrompt, modelTier = "Basic", maxTokens = 1000, temperature = 0.7 } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return new Response(JSON.stringify({ error: "Prompt is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 1. Verify user profile and tier from database
    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("role, selected_ai_model, account_status")
      .eq("id", user.id)
      .single();

    if (profile?.account_status === "banned" || profile?.account_status === "suspended") {
      return new Response(JSON.stringify({ error: "Hisobingiz faol emas." }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const isAdmin = profile?.role === "admin" || profile?.role === "super_admin";
    const userTier = profile?.selected_ai_model?.replace(/^AI\s+/i, "").trim() || "Basic";

    // Regular users can only use their assigned tier
    const effectiveTier = isAdmin ? modelTier : userTier;

    // Distinct models based on tier
    const modelMapping: Record<string, string> = {
      Basic: "gemini-1.5-flash-8b",
      Standard: "gemini-1.5-flash",
      Advanced: "gemini-1.5-pro",
      Expert: "gemini-1.5-pro",
      Premium: "gemini-1.5-pro",
    };

    const targetModel = modelMapping[effectiveTier] || "gemini-1.5-flash";

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${geminiApiKey}`;

    const geminiRes = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemPrompt ? systemPrompt + "\n\n" : ""}${prompt}` }],
          },
        ],
        generationConfig: {
          temperature: Math.min(Math.max(temperature, 0), 1),
          maxOutputTokens: Math.min(maxTokens, 4000),
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return new Response(
        JSON.stringify({ error: "Upstream AI provider error", details: errText }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await geminiRes.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Log AI usage securely on server
    try {
      await supabaseClient.from("ai_usage_logs").insert([
        {
          user_id: user.id,
          ai_model_code: `ai_${effectiveTier.toLowerCase()}`,
          status: "success",
          prompt_tokens: Math.round(prompt.length / 4),
          completion_tokens: Math.round(replyText.length / 4),
          action_type: "edge_proxy_query",
        },
      ]);
    } catch (_) {
      // Ignore logging failure to not block user response
    }

    return new Response(
      JSON.stringify({
        text: replyText,
        modelUsed: targetModel,
        tier: effectiveTier,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
