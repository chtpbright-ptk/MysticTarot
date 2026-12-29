import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  
  app.use(express.json());

  // In-memory sliding window request tracker (24 hours)
  let requestTimestamps: number[] = [];

  function recordRequest() {
    const now = Date.now();
    requestTimestamps.push(now);
    requestTimestamps = requestTimestamps.filter(t => now - t < 24 * 60 * 60 * 1000);
  }

  function getQuotaStatus() {
    const now = Date.now();
    requestTimestamps = requestTimestamps.filter(t => now - t < 24 * 60 * 60 * 1000);
    return {
      usage: requestTimestamps.length,
      limit: 20,
      percentage: Math.min(100, (requestTimestamps.length / 20) * 100)
    };
  }

  // Helper for generating content with automatic model fallback and retries on high demand or quota exhaustion
  async function generateContentWithFallback(ai: any, params: {
    contents: string;
    config?: any;
  }) {
    recordRequest(); // Log this request attempt
    const modelsToTry = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-1.5-pro"];
    let lastError: any = null;

    for (const model of modelsToTry) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          console.log(`Attempting generation with model: ${model} (attempt ${attempt + 1})`);
          return await ai.models.generateContent({
            model,
            contents: params.contents,
            config: params.config,
          });
        } catch (error: any) {
          lastError = error;
          console.error(`Error with model ${model} (attempt ${attempt + 1}):`, error?.message || error);
          await new Promise(r => setTimeout(r, 600 * (attempt + 1)));
        }
      }
    }
    throw lastError || new Error("All AI models are currently unavailable. Please try again in a moment.");
  }

  // API Route to fetch current Quota Status
  app.get("/api/quota/status", (req, res) => {
    res.json(getQuotaStatus());
  });

  // Helper function for Hybrid Local Synthesis Fallback
  function buildHybridFallbackReading(cardDetails: any[], cardNames: string[], categoryId: string, categoryName: string) {
    if (categoryId === 'love') {
      return {
        en: `For Singles:
Your path brings encouraging opportunities in love and self-discovery. Focus on staying true to yourself, staying open-minded, and allowing meaningful connections to unfold naturally without pressure.

For Relationships:
Your relationship is entering a supportive phase for deeper connection. Honest, compassionate communication and thoughtful gestures will bring you and your partner closer together.`,

        my: `Singles (တစ်ကိုယ်ရည်များ) အတွက်:
သင့်နှလုံးသားအတွက် အဆင်ပြေမည့် အခွင့်အလမ်းများ ပွင့်လင်းလာနေပါသည်။ မိမိကိုယ်ကို ချစ်မြတ်နိုးပြီး အမှန်အတိုင်း နေထိုင်ပါက သင့်တော်သော လက်တွဲဖော်နှင့် သဘာဝအတိုင်း ဆုံတွေ့ပါလိမ့်မည်။

Relationships (အိမ်ထောင်ရှင်/ချစ်သူများ) အတွက်:
သင့်၏ အချစ်ရေးတွင် နားလည်မှု ပိုမိုခိုင်မာလာမည့် အချိန်ဖြစ်ပါသည်။ ပွင့်လင်းစွာ တိုင်ပင်ဆွေးနွေးခြင်းနှင့် အပြန်အလှန် ဂရုစိုက်ခြင်းတို့က သင့်တို့နှစ်ဦးကို ပိုမိုနီးကပ်စေမည်ဖြစ်သည်။`
      };
    } else if (categoryId === 'yesno') {
      return {
        en: `Favorable Direction (Yes):
The current conditions align positively with your intention. Trust your intuition and proceed step-by-step with steady confidence.`,

        my: `ဖြစ်နိုင်ပါသည် (Yes):
လက်ရှိ အနေအထားများသည် သင့်အတွက် အပြုသဘောဆောင်သော လမ်းကြောင်းကို ညွှန်ပြနေပါသည်။ သင့်၏ ပင်ကိုယ်အသိစိတ်ကို ယုံကြည်၍ ယုံကြည်မှုရှိစွာ ရှေ့ဆက်ပါ။`
      };
    } else if (cardDetails && cardDetails.length === 1) {
      return {
        en: `Current Situation:
Today calls for a balanced mindset and mindful presence. Stay grounded in your priorities and trust your decisions.

Practical Advice:
Focus your energy on one key task today. Taking quiet, deliberate steps will ensure clarity and peace of mind.`,

        my: `လက်ရှိ အခြေအနေ:
ယနေ့တွင် တည်ငြိမ်သော စိတ်ထားဖြင့် အရေးကြီးသော ကိစ္စများကို သတိပြုပါ။ သင့်၏ ဆုံးဖြတ်ချက်များကို ယုံကြည်ပါ။

လက်တွေ့ အကြံပြုချက်:
စိတ်အေးချမ်းစွာဖြင့် အရာရာကို သေချာစွာ ဆောင်ရွက်ပါ။ မျှတသော ချဉ်းကပ်မှုက အကောင်းဆုံး ရလဒ်ကို ရရှိစေမည်ဖြစ်သည်။`
      };
    } else {
      return {
        en: `Current Situation:
You are navigating a period of meaningful progress. Focus on establishing stability and honoring your current progress.

Key Focus & Challenge:
Avoid rushing into decisions before gathering all necessary facts. Take time to assess your options thoughtfully.

Practical Advice:
Proceed with calm confidence. Open communication and steady actions will guide you toward a positive outcome.`,

        my: `လက်ရှိ အခြေအနေ:
သင်သည် တိုးတက်ပြောင်းလဲနေသော အချိန်အပိုင်းအခြားကို ဖြတ်သန်းနေပါသည်။ လက်ရှိတွင် တည်ငြိမ်မှုကို တည်ဆောက်ပြီး စနစ်တကျ ဆောင်ရွက်ပါ။

ဂရုပြုရမည့် အချက်:
အလောတကြီး ဆုံးဖြတ်ခြင်းကို ရှောင်ကြဉ်ပါ။ အချက်အလက်များကို သေချာစွာ စိစစ်ပြီးမှ ဆုံးဖြတ်ပါ။

လက်တွေ့ အကြံပြုချက်:
တည်ငြိမ်စွာဖြင့် ခြေလှမ်းမှန်မှန် လှမ်းပါ။ ပွင့်လင်းစွာ ပြောဆိုဆက်ဆံခြင်းဖြင့် အဆင်ပြေသော ရလဒ်ကို ရရှိပါလိမ့်မည်။`
      };
    }
  }

  // Helper to extract user API key from request headers ONLY (strict user key enforcement)
  function getApiKey(req: express.Request): string | null {
    const userKey = req.headers['x-gemini-api-key'];
    if (typeof userKey === 'string' && userKey.trim().length > 5) {
      return userKey.trim();
    }
    return null;
  }

  // API Route for Tarot Reading
  app.post("/api/tarot/reading", async (req, res) => {
    const { cards, cardDetails, language, categoryName, categoryId } = req.body;

    if (!cards || cards.length === 0) {
      return res.status(400).json({ error: "No cards provided." });
    }

    const apiKey = getApiKey(req);
    if (!apiKey) {
      return res.status(401).json({ 
        error: "MISSING_API_KEY", 
        message: "A custom Gemini API Key is required. Please set your API Key in Settings." 
      });
    }

    // Try Gemini synthesis first with strict system instructions and hybrid inputs
    try {

      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Dynamic variation factor based on seed, timestamp, and drawn cards
      const timestamp = Date.now();
      const randomSeed = Math.floor(Math.random() * 1000000);
      const cardNamesJoined = cards.join(", ");
      const thematicFocuses = ['clarity and inner alignment', 'practical timing and patience', 'perspective shift and renewed focus', 'heart coherence and grounded choices', 'mindful action and momentum'];
      const chosenFocus = thematicFocuses[randomSeed % thematicFocuses.length];
      const variationFactor = `Seed: ${randomSeed}_${timestamp} | Drawn Deck State: [${cardNamesJoined}] | Dynamic Focus Angle: ${chosenFocus}`;

      let readingFormat = "";
      if (categoryId === 'yesno') {
        readingFormat = "Return 2 simple paragraphs:\n1. Clear directional stance (Favorable / Yes, Proceed with caution / No, or Balanced Direction).\n2. Direct, actionable advice for next steps.";
      } else if (categoryId === 'love') {
        readingFormat = "Return exactly two separate sections:\nFor Singles:\n[1 warm, practical paragraph on current romantic energy and actionable advice]\n\nFor Relationships:\n[1 warm, practical paragraph on partnership situation and actionable advice]";
      } else if (cards.length === 1) {
        readingFormat = "Return 2 simple paragraphs:\n1. Current Situation in plain, relatable language.\n2. Easy, actionable advice for today.";
      } else {
        readingFormat = "Return 3 simple paragraphs:\n1. Current situation & energy state in clear, everyday words.\n2. Main focus or key challenge to navigate.\n3. Practical advice & next steps.";
      }

      const cardSummaries = cardDetails && cardDetails.length > 0
        ? cardDetails.map((c: any, i: number) => `Card ${i + 1}: ${c.name?.en || c.name} -> Theme: ${c.meaning?.en || ''}`).join('\n')
        : `Drawn Cards: ${cards.join(", ")}`;

      const systemInstruction = `You are a warm, practical, and intuitive advisor delivering a personalized reading synthesis.

### MANDATORY INSTRUCTIONS & STRICT BOUNDARIES
1. ABSOLUTELY NO CARD DEFINITIONS OR ENCYCLOPEDIC EXPLANATIONS: Do NOT mention card names, card meanings, or card definitions anywhere in the text (FORBIDDEN: Never write "The Fool represents...", "This card means...", "Drawn card shows...", etc.). The user already sees the drawn cards on screen.
2. 100% LIFE SITUATION & ACTIONABLE ADVICE: Focus purely and exclusively on analyzing the user's real-life situation, mindset, current focus area, and practical advice.
3. ADAPT TO CATEGORY: Tailor your guidance specifically to the ${categoryName || 'General'} category.
4. LOVE CATEGORY SPECIAL RULE: When category is Love, you MUST provide two distinct sections: 'For Singles:' and 'For Relationships:'.
5. VARIATION REQUIREMENT: Use the dynamic variation seed and deck state provided to craft a unique, fresh reading synthesis with unique phrasing and contextual depth. NEVER output repetitive or generic boilerplate responses.
6. SIMPLE & NATURAL LANGUAGE: Write in clear, warm, practical, everyday language without convoluted jargon or metaphysical fluff.
7. STRICT JSON OUTPUT: Return ONLY a valid JSON object matching {"en": "...", "my": "..."}. No markdown code blocks, backticks, or extra text.`;

      const prompt = `DYNAMIC VARIATION SEED & DECK STATE:
${variationFactor}

Category: ${categoryName || 'General'}
Required Output Format:
${readingFormat}

Pre-Drawn Card Context (for your internal synthesis ONLY - DO NOT list or name these cards in your output):
${cardSummaries}

Please synthesize this into a fresh, unique, actionable reading focused 100% on real-life guidance, situational clarity, and practical choices. Do NOT mention card names or definitions.

Respond strictly with a JSON object: {"en": "...", "my": "..."}`;

      const response = await generateContentWithFallback(ai, {
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: {
              en: { type: "string" },
              my: { type: "string" }
            },
            required: ["en", "my"]
          }
        }
      });

      let responseText = response.text;
      if (typeof responseText !== 'string' && responseText !== undefined) {
        responseText = JSON.stringify(responseText);
      }
      
      let parsed = { en: "", my: "" };
      if (responseText) {
        const cleanJson = responseText.replace(/```json/gi, "").replace(/```/g, "").trim();
        try {
          parsed = JSON.parse(cleanJson);
        } catch (e1) {
          const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            try {
              parsed = JSON.parse(jsonMatch[0]);
            } catch (e2) {}
          }
        }
      }

      if (!parsed.en || !parsed.my) {
        if (typeof responseText === 'string' && responseText.length > 20) {
          parsed = { en: responseText, my: responseText };
        } else {
          throw new Error("Invalid response format from AI, using fallback synthesis.");
        }
      }

      res.json({ text: parsed, quota: getQuotaStatus() });
    } catch (error: any) {
      console.warn("Gemini API error / Rate Limit reached, serving Hybrid Synthesis Fallback:", error?.message || error);
      const fallbackReading = buildHybridFallbackReading(cardDetails, cards, categoryId, categoryName);
      res.json({ text: fallbackReading, quota: getQuotaStatus() });
    }
  });

  // API Route for Zodiac Birth Chart
  app.post("/api/astrology/calculator", async (req, res) => {
    const { name, dob, time, city, language } = req.body;

    try {
      if (!dob || !city) {
        return res.status(400).json({ error: "Missing required fields." });
      }

      const apiKey = getApiKey(req);
      if (!apiKey) {
        return res.status(401).json({ 
          error: "MISSING_API_KEY", 
          message: "A Gemini API Key is required. Please set your API Key in Settings." 
        });
      }

      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const timeString = time ? `at ${time}` : "(birth time unknown, calculated for solar noon)";
      const namePromptSection = name 
        ? `The user's name is "${name}". You MUST personalize the entire birth chart reading by referring to "${name}" by their name naturally throughout the reading to make it intimate, deeply personal, and customized for them.` 
        : "Explain the birth chart reading clearly and personalizing it with comforting words.";

      const prompt = `You are an expert astrologer. Calculate a simple birth chart analysis strictly using the **Tropical Astrology system** (using Placidus houses, where 0° Aries is the Spring Equinox) for someone born on ${dob} ${timeString} in ${city}.
${namePromptSection}
Provide their exact tropical Sun sign, Moon sign, and Ascendant/Rising sign based on the tropical longitude calculations. Write a paragraph describing their core personality and zodiac elements based on these tropical signs. 
${!time ? "Since their exact birth time is unknown, explain that their planetary placements are calculated for noon and the Ascendant is estimated." : ""}

The user's preferred language is ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
Write your entire reading in ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
Make the tone mystical, premium, comforting, clean, and minimalist. Do not include markdown formatting like **.`;

      const response = await generateContentWithFallback(ai, { contents: prompt });

      res.json({ text: response.text, quota: getQuotaStatus() });
    } catch (error: any) {
      console.warn("Astrology API error / Rate Limit reached, serving Fallback:", error?.message || error);
      const isMy = language === 'my';
      const fallbackText = isMy
        ? `နက္ခတ်ဗေဒင် ဇာတာခွင် သုံးသပ်ချက် (${name || 'သင်'} အတွက်) - မွေးဖွားရာ မွေးသက္ကရာဇ် ${dob || ''} (${city || ''}) ၏ စကြဝဠာ ဂြိုဟ်နက္ခတ် တည်ရှိပုံများအရ သင့်တွင် ထက်မြက်သော ပင်ကိုယ်အသိစွမ်းအား၊ စိတ်ဓာတ်ခွန်အားနှင့် ထူးခြားသော အလားအလာများ ရှိနေပါသည်။ မွေးဖွားချိန် အတိအကျနှင့် အိမ်ကွက်များသည် သင့်အား အောင်မြင်မှုလမ်းကြောင်းဆီသို့ ဦးတည်စေပြီး အတွင်းစိတ် ငြိမ်းချမ်းမှုကို ပေးစွမ်းနိုင်ပါသည်။`
        : `Tropical Birth Chart Analysis for ${name || 'you'} (Born ${dob || ''} in ${city || ''}): The celestial alignments at the moment of your birth highlight a strong foundational intuition, natural resilience, and versatile creative potential. Your planetary placements foster inner wisdom and strategic personal growth.`;
      res.json({ text: fallbackText, quota: getQuotaStatus() });
    }
  });

  // API Route for Zodiac Compatibility
  app.post("/api/astrology/compatibility", async (req, res) => {
    const { personA, personB, language } = req.body;

    try {
      if (!personA || !personB) {
        return res.status(400).json({ error: "Missing required fields." });
      }

      const apiKey = getApiKey(req);
      if (!apiKey) {
        return res.status(401).json({ 
          error: "MISSING_API_KEY", 
          message: "A Gemini API Key is required. Please set your API Key in Settings." 
        });
      }

      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const timeA = personA.time ? `at ${personA.time}` : "(birth time unknown, calculated for noon)";
      const timeB = personB.time ? `at ${personB.time}` : "(birth time unknown, calculated for noon)";

      const prompt = `You are an expert astrologer. Calculate the synastry and relationship compatibility between two people strictly utilizing the **Tropical Astrology system** (Placidus houses, Aries 0° aligned with Spring Equinox):
Person A: Born on ${personA.dob} ${timeA} in ${personA.city}
Person B: Born on ${personB.dob} ${timeB} in ${personB.city}

Calculate their tropical planetary aspects and describe their relationship dynamics, natural harmony, and potential challenges based on these tropical signs.

The user's preferred language is ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
Write your entire reading in ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
Make the tone mystical, premium, comforting, clean, and minimalist. Do not include markdown formatting like **.`;

      const response = await generateContentWithFallback(ai, { contents: prompt });

      res.json({ text: response.text, quota: getQuotaStatus() });
    } catch (error: any) {
      console.warn("Astrology Compatibility API error / Rate Limit reached, serving Fallback:", error?.message || error);
      const isMy = language === 'my';
      const cityA = personA?.city || '';
      const cityB = personB?.city || '';
      const fallbackText = isMy
        ? `နက္ခတ်ဗေဒင် လိုက်ဖက်မှု သုံးသပ်ချက် - ${cityA} တွင် မွေးဖွားသူနှင့် ${cityB} တွင် မွေးဖွားသူတို့၏ စကြဝဠာ ဂြိုဟ်နက္ခတ် ဓာတ်သဘာဝများ ချိတ်ဆက်မှုအရ သင့်တို့နှစ်ဦးတွင် အပြန်အလှန် ဖြည့်ဆည်းပေးနိုင်သော စွမ်းအင်များနှင့် နက်ရှိုင်းသော သံယောဇဉ် တည်ဆောက်နိုင်သော အလားအလာများ ရှိနေပါသည်။ ပွင့်လင်းစွာ နားလည်မှုယူခြင်းဖြင့် ပိုမို ခိုင်မာသော ဆက်ဆံရေးကို ပိုင်ဆိုင်နိုင်မည်ဖြစ်သည်။`
        : `Zodiac Synastry & Compatibility Analysis: The tropical planetary alignment between Person A (born in ${cityA}) and Person B (born in ${cityB}) indicates a harmonious exchange of complementary elemental energies. With active emotional support and clear communication, this relationship possesses deep emotional alignment and mutual understanding.`;
      res.json({ text: fallbackText, quota: getQuotaStatus() });
    }
  });

  // API Route for Pick a Pile Reading
  app.post("/api/pickapile/reading", async (req, res) => {
    const { pileId, pileTitle, topic, question, language } = req.body;

    try {
      const apiKey = getApiKey(req);
      if (!apiKey) {
        return res.status(401).json({ 
          error: "MISSING_API_KEY", 
          message: "A Gemini API Key is required. Please set your API Key in Settings." 
        });
      }

      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const userQuestionPrompt = question && question.trim().length > 0
        ? `The user's specific intent or question is: "${question}".`
        : `The general topic selected is: "${topic || 'General Guidance'}".`;

      const prompt = `You are an intuitive, highly compassionate tarot & energy reader delivering a deep, multi-part "Pick a Pile" reading synthesis for ${pileTitle || 'Pile ' + pileId}.

${userQuestionPrompt}

Provide a comprehensive, encouraging, and deeply insightful reading with 4 clearly structured sections:
1. Current Energy & Mindset Overview
2. Unspoken Messages & Intuitive Insights
3. Practical Action Steps & Timing Guidance
4. Affirmation & Mindful Takeaway

The user's preferred language is ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
Write your entire reading in ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
Tone: Empathetic, empowering, direct, and grounded without preachy jargon. Do NOT use markdown asterisks or code formatting. Write clear paragraphs with line breaks between sections.`;

      const response = await generateContentWithFallback(ai, { contents: prompt });

      res.json({ text: response.text, quota: getQuotaStatus() });
    } catch (error: any) {
      console.warn("Pick a Pile API error / Rate Limit reached, serving Fallback:", error?.message || error);
      const isMy = language === 'my';
      const fallbackText = isMy
        ? `ခေါင်းစဉ်: ${topic || 'အထွေထွေ လမ်းညွှန်ချက်'} (${pileTitle || 'Pile ' + pileId})

၁။ လက်ရှိ စွမ်းအင်နှင့် စိတ်နေသဘောထား:
သင်သည် မရေရာမှုများအကြားမှ သေချာသော လမ်းကြောင်းကို ရှာဖွေနေသည့် အချိန်သို့ ရောက်ရှိနေပါသည်။ အတွင်းစိတ် တည်ငြိမ်မှုကို ဦးစားပေးပါ။

၂။ အဓိက လျှို့ဝှက်ချက်နှင့် သတင်းစကား:
သင့်ထံသို့ ရောက်ရှိလာမည့် အခွင့်အလမ်းသစ်များသည် အလောတကြီး မဟုတ်ဘဲ စနစ်တကျ ပြင်ဆင်မှုမှတစ်ဆင့် ပေါ်ပေါက်လာမည်ဖြစ်သည်။

၃။ လက်တွေ့ အကြံပြုချက်:
မလိုအပ်သော စိုးရိမ်မှုများကို စွန့်လွှတ်ပြီး သင့်ထိန်းချုပ်နိုင်သော ကိစ္စရပ်များပေါ်တွင်သာ အာရုံစိုက်ပါ။

၄။ သတိပြုရန် ဆောင်ပုဒ်:
"ငါ၏ အတွင်းစိတ် တည်ငြိမ်မှုသည် ငါ၏ အကြီးမားဆုံး ခွန်အားဖြစ်သည်။"`
        : `Reading for ${pileTitle || 'Pile ' + pileId} — Topic: ${topic || 'General Guidance'}

1. Current Energy & Mindset:
You are navigating a threshold of subtle transition. Focus on preserving your mental clarity and protecting your energy.

2. Intuitive Insights:
Opportunities are aligning behind the scenes. What seems delayed is actually allowing essential details to fall into place.

3. Practical Action Steps:
Take steady, deliberate action today. Focus on what is within your immediate control and release attachment to rigid outcomes.

4. Daily Affirmation:
"I trust my timing and embrace every step of my unique journey."`;
      res.json({ text: fallbackText, quota: getQuotaStatus() });
    }
  });

  // API Route for AI Tarot Reading Chat
  app.post("/api/tarot/chat", async (req, res) => {
    const { message, history, language, selectedCards, persona } = req.body;

    try {
      if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({ error: "Message is required." });
      }

      const apiKey = getApiKey(req);
      if (!apiKey) {
        return res.status(401).json({ 
          error: "MISSING_API_KEY", 
          message: "A Gemini API Key is required. Please set your API Key in Settings." 
        });
      }

      const ai = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Sample 1 to 3 random cards from the deck for this query if no session cards are selected
      const sampleDeck = [
        { name: "The Fool", symbol: "🃏", meaning: "New beginnings, optimism, trusting the process." },
        { name: "The Magician", symbol: "🪄", meaning: "Manifestation, resourcefulness, taking action." },
        { name: "The High Priestess", symbol: "📜", meaning: "Intuition, subconscious wisdom, sacred truth." },
        { name: "The Empress", symbol: "🌸", meaning: "Abundance, fertility, nurturing energy." },
        { name: "The Emperor", symbol: "👑", meaning: "Structure, authority, logical focus." },
        { name: "The Lovers", symbol: "💞", meaning: "Harmony, relationships, meaningful choices." },
        { name: "The Chariot", symbol: "🛒", meaning: "Determination, momentum, overcoming obstacles." },
        { name: "Strength", symbol: "🦁", meaning: "Inner courage, patience, gentle power." },
        { name: "The Hermit", symbol: "🏮", meaning: "Self-reflection, inner guidance, quiet wisdom." },
        { name: "Wheel of Fortune", symbol: "🎡", meaning: "Cycles, pivotal turning points, destiny." },
        { name: "Justice", symbol: "⚖️", meaning: "Fairness, truth, cause and effect." },
        { name: "The Star", symbol: "⭐", meaning: "Hope, inspiration, spiritual healing." },
        { name: "The Moon", symbol: "🌙", meaning: "Unconscious fears, intuition, navigating shadows." },
        { name: "The Sun", symbol: "☀️", meaning: "Joy, success, warmth, vitality." },
        { name: "Ace of Cups", symbol: "🍷", meaning: "Emotional overflow, new love, deep peace." },
        { name: "Three of Swords", symbol: "🗡️", meaning: "Heartbreak, emotional clarity, release." },
        { name: "Six of Wands", symbol: "🪄🏆", meaning: "Victory, public recognition, confidence." },
        { name: "Ten of Pentacles", symbol: "🪙🏰", meaning: "Long-term wealth, legacy, family harmony." }
      ];

      // Use user's selected cards from TarotApp if available, else pick random cards
      let drawnCards: Array<{ name: string; symbol: string; meaning: string }> = [];
      if (Array.isArray(selectedCards) && selectedCards.length > 0) {
        drawnCards = selectedCards.map((c: any) => ({
          name: typeof c.name === 'object' ? (c.name.en || c.name.my || 'Tarot Card') : String(c.name || 'Tarot Card'),
          symbol: c.symbol || '🎴',
          meaning: typeof c.meaning === 'object' ? (c.meaning.en || c.meaning.my || '') : String(c.meaning || (c.keywords ? c.keywords.join(', ') : ''))
        }));
      } else {
        const shuffled = [...sampleDeck].sort(() => Math.random() - 0.5);
        drawnCards = shuffled.slice(0, 2);
      }

      const cardsText = drawnCards.map((c, i) => `Card ${i + 1}: ${c.name} (${c.symbol}) ${c.meaning ? `- Theme: ${c.meaning}` : ''}`).join("\n");

      const conversationHistory = Array.isArray(history) && history.length > 0
        ? history.slice(-6).map((h: any) => `${h.role === 'user' ? 'User' : 'Tarot AI'}: ${h.content}`).join("\n")
        : "";

      // Persona instruction customization
      let personaPrompt = "You are a compassionate, empathetic, encouraging, and warm AI Tarot Reader who offers gentle guidance.";
      if (persona === 'truth') {
        personaPrompt = "You are a direct, candid, pragmatically honest, and no-nonsense AI Tarot Reader who delivers clear, straightforward truth without sugarcoating.";
      } else if (persona === 'seer') {
        personaPrompt = "You are a deeply mystical, poetic, and esoteric AI Tarot Seer who speaks with cosmic depth, symbolic resonance, and ancient wisdom.";
      }

      const prompt = `${personaPrompt}

${Array.isArray(selectedCards) && selectedCards.length > 0 ? "Seeker's Persistent Drawn Cards from recent Tarot session:" : "Drawn Tarot Cards for this query:"}
${cardsText}

User's Question: "${message}"

${conversationHistory ? `Previous Conversation:\n${conversationHistory}\n` : ''}

Instructions:
1. Provide a warm, direct, and insightful answer connecting the cards directly to the user's specific question: "${message}".
2. Make your response practical, actionable, easy to understand, and tailored specifically to what the user is asking.
3. If the user asks a timing or relationship question (such as "When will I get a lover / ဘယ်တော့ရည်းစားရမှာလဲ?" or career timing), DO NOT just explain card definitions. You MUST structure your answer with:
   - 1. Current Situational Analysis (အခြေအနေ သုံးသပ်ချက်)
   - 2. Practical Suggestions & Steps (လက်တွေ့ အကြံပြုချက်များနှင့် ဆောင်ရန်/ရှောင်ရန်များ)
   - 3. Estimated Timeline / Period (ခန့်မှန်း အချိန်ကာလ) - Give a specific estimated timeframe window (e.g., within 1-3 months, coming season, or key personal milestone) based on card energies.
4. Preferred Language: ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
5. Respond strictly in ${language === 'my' ? 'Myanmar (Burmese)' : 'English'}.
6. Keep the formatting clean, well-spaced, and encouraging. Do NOT use markdown code blocks.`;

      const response = await generateContentWithFallback(ai, { contents: prompt });

      res.json({ 
        text: response.text, 
        cards: drawnCards,
        quota: getQuotaStatus() 
      });
    } catch (error: any) {
      console.warn("AI Tarot Chat API error / Rate Limit reached:", error?.message || error);
      const isMy = language === 'my';
      const fallbackCards = [
        { name: "The Star", symbol: "⭐", meaning: "Hope, inspiration, spiritual healing." },
        { name: "The Magician", symbol: "🪄", meaning: "Manifestation, resourcefulness, taking action." }
      ];
      const fallbackText = isMy
        ? `တားရော့ကတ်များ [The Star ⭐] နှင့် [The Magician 🪄] ရရှိပါသည်။

၁။ အခြေအနေ သုံးသပ်ချက်:
သင့်မေးခွန်းအတွက် ရရှိသော ကတ်များသည် အနာဂတ်အတွက် မျှော်လင့်ချက်သစ်နှင့် မိမိ၏ ပြင်ဆင်မှုများအပေါ် မူတည်၍ ရလဒ်ကောင်းများ ထွက်ပေါ်လာမည်ကို ပြသနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များ:
- မိမိကိုယ်ကို ယုံကြည်မှု တည်ဆောက်ပြီး မလိုအပ်သော စိုးရိမ်မှုများကို လွှတ်ချပါ။
- လှုပ်ရှားဆောင်ရွက်မှု အသစ်များကို စတင်ရန် အဆင်သင့်ပြင်ပါ။

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၁ လမှ ၃ လအတွင်း (သို့မဟုတ် အခွင့်အလမ်းသစ်များကို လက်ခံရယူရန် အဆင်သင့်ဖြစ်ချိန်တွင်) ထင်ရှားသော တိုးတက်မှုနှင့် အပြောင်းအလဲများ စတင်တွေ့ရှိရပါလိမ့်မည်။`
        : `Drawn Cards: [The Star ⭐] and [The Magician 🪄]

1. Situational Analysis:
The cards drawn reveal a powerful combination of renewed hope and active personal potential aligning for you.

2. Practical Suggestions:
- Focus on building self-confidence and letting go of past doubts.
- Stay open to new social connections and active steps.

3. Estimated Timeline:
Noticeable shifts and key opportunities are expected within 1 to 3 months as your energy aligns.`;

      res.json({ 
        text: fallbackText, 
        cards: fallbackCards,
        quota: getQuotaStatus() 
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(3000, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:3000`);
  });
}

startServer();
