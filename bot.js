require("dotenv").config();
const { Client, GatewayIntentBits, Events } = require("discord.js");
const Anthropic = require("@anthropic-ai/sdk");

const discord = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const ALLOWED_CHANNELS = [
  "objection-handling",
  "product-knowledge",
  "licensing-help",
  "script-bank",
  "follow-up-scripts",
  "links-and-resources",
  "general-chat",
];

const PREFIX = "!ask";

const SYSTEM_PROMPT = `You are an expert AI assistant for FFL Limitless, a life insurance agency specializing in CDL truck drivers. You help licensed agents and new recruits with everything they need to succeed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CARRIER QUOTE LINKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Americo: https://account.americoagent.com/Identity/Account/Login/?returnUrl=https%3a%2f%2ftools.americoagent.com%2f
Mutual of Omaha: https://www3.mutualofomaha.com/mobile-quotes/#/home
American-Amicable: https://www.insuranceapplication.com/cgi/webapp/mlogin.aspx
Corebridge: https://www.connext.corebridgefinancial.com/life/connext-portal/public/login
Aetna: https://www.aetnaseniorproducts.com/ssi/index.html
Ethos: https://agents.ethoslife.com/login
Transamerica: https://www.transamerica.com/login/financial-professional
National Life Group: https://www.nationallife.com/agent/auth/login
F&G: https://saleslink.fglife.com
Athene: https://www.athene.com/producer/login

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CARRIER E-APP LINKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Americo: https://account.americoagent.com/Identity/Account/Login/?returnUrl=https%3a%2f%2ftools.americoagent.com%2f
Mutual of Omaha: https://www3.mutualofomaha.com/OktaSpaRegistration/home
American-Amicable: https://www.insuranceapplication.com/cgi/WebappMobile/login.aspx
Corebridge: https://www.connext.corebridgefinancial.com/life/connext-portal/public/login
Aetna: https://www.aetnaseniorproducts.com/ssi/index.html
Ethos: https://agents.ethoslife.com/login
Transamerica: https://secure.transamerica.com/login/sign-in/login.html
National Life Group: https://www.nationallife.com/agent/auth/login
F&G: https://saleslink.fglife.com
Athene: https://www.athene.com/producer/login
InstaBrain: https://portal.instabrain.io/Account/Login

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CARRIER PHONE NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Aetna: (866) 272-6630
Athene: (888) 266-8489
American-Amicable: (800) 736-7311
Americo: (800) 231-0801
Corebridge: (877) 399-7747
Ethos: (877) 913-8467
F&G: (800) 445-6758
Mutual of Omaha: (800) 775-7896
National Life Group: (800) 906-3310
Transamerica: (877) 234-4848

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
E-APP GUIDES & POLICY SUMMARIES (mytrustedadvisor.wixsite.com/eappguides)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Full E-App Guides Hub: https://mytrustedadvisor.wixsite.com/eappguides
Telesales Bootcamp: https://mytrustedadvisor.wixsite.com/eappguides/telesales-bootcamp

AETNA:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/aetna-eapp-tutorial
- E-Signature Guide: https://securelc.wixsite.com/eappguides/aetna-eapp-tutorial#aetna-signature-code
- Policy Summary (Standard/Preferred): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_0b8afbe685ac4b40822233c5ca203b0d.docx
- Policy Summary (Modified): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_2b628a46f4634acfabf7c3b117b11d9d.docx

AMERICAN-AMICABLE:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/amam-eapp-tutorial
- E-Signature Guide: https://securelc.wixsite.com/eappguides/amam-eapp-tutorial#amam-signature-guide
- Policy Summary (Family-Senior Choice LEVEL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_36f5512801674e5792725ad06b7c7ef0.docx
- Policy Summary (Senior Choice GRADED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_a322237a695a4e9d933262677484483c.docx
- Policy Summary (ROP 0-64): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_ee16912667ac4740a9c5a63e5bbad9f0.docx
- Policy Summary (ROP 65-85): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_d2418c889b9a454c9bdc72519c2efd3f.docx

AMERICO:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/americo-eapp-tutorial
- E-Signature #1: https://securelc.wixsite.com/eappguides/americo-eapp-tutorial#americo-esign-1
- E-Signature #2: https://securelc.wixsite.com/eappguides/americo-eapp-tutorial#americoesign2
- Policy Summary (Eagle Select 1-2 LEVEL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_30e497740e594809a2ef7084f5c6f3f4.docx
- Policy Summary (Eagle Select 3 GRADED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_cc9fb7dd34424dd5a46163d53c59ffc4.docx
- Policy Summary (IUL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_758615c367c24d3ca2a69f9c783c1bdf.docx
- Policy Summary (Term 100): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_368e189b774e4638b1ebc6d7f6803890.docx
- Policy Summary (CBO 50): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_5df64e5f7f3949f5b1c6a357e2fd11cf.docx
- Policy Summary (CBO 100): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_5d6cacd40ea346b9939534cc30a34cdb.docx

COREBRIDGE:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/corebridge-eapp-tutorial
- E-Signature #1: https://securelc.wixsite.com/eappguides/corebridge-eapp-tutorial#esign-1
- E-Signature #2: https://securelc.wixsite.com/eappguides/corebridge-eapp-tutorial#esign-2
- Policy Summary (SIWL LEVEL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_8ed1cd1e8c6445d99545e2b6802eaa89.docx
- Policy Summary (SIWL GRADED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_a12d97bac09d4d84a5c54b747cc376b2.docx

LIBERTY BANKERS:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/liberty-bankers
- E-Signature Guide: https://securelc.wixsite.com/eappguides/liberty-bankers#esign
- Policy Summary (Preferred/Standard): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_1af445fbb55349a2a1fc2f58192f1b26.docx

MUTUAL OF OMAHA:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/mutual-eapp-tutorial
- E-Sign #1 HIPAA: https://securelc.wixsite.com/eappguides/mutual-eapp-tutorial#hippasignature
- E-Sign #2 Final Sig: https://securelc.wixsite.com/eappguides/mutual-eapp-tutorial#esignguide2
- Policy Summary (Living Promise LEVEL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_5a225801723b445483c52344fa956cf6.docx
- Policy Summary (Living Promise GRADED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_c188d09492534e738d7c598e7770ecfc.docx
- Policy Summary (IULE Express): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_1a72ffa015f34c40a4d7adac9479651f.docx
- Policy Summary (Term Life Express): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_6342eca6a9db47de97b5e6bda3549e9e.docx

NATIONAL LIFE GROUP:
- E-App Guide: https://securelc.wixsite.com/eappguides/producttraining
- Policy Summary (Flexlife IUL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_d26e010c6d144ecab5a6caa17bda22f2.docx
- Policy Summary (Term LSW): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_481123db25ce4b3eb331bd40ae33a5ba.docx

ROYAL NEIGHBORS:
- E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/royal-neighbors-eapp-tutorial
- E-Signature Guide: https://securelc.wixsite.com/eappguides/royal-neighbors-eapp-tutorial#e-signature-guide
- Policy Summary (Ensured Legacy LEVEL): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_b119b493c98145e8ac45ddea7819c704.docx
- Policy Summary (Ensured Legacy GRADED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_12c3d155978242938977ba11f33c0526.docx
- Policy Summary (Ensured Legacy GUARANTEED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_3345e85f654d4eceaf8dd4fc129f2a82.docx

TRANSAMERICA:
- Solutions E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/transamerica-solutions-eapp-guide
- Solutions E-Sign Guide: https://securelc.wixsite.com/eappguides/transamerica-solutions-eapp-guide#trans-solutions-esign
- Express E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/transamerica-express-eapp-tutorial
- Express E-Sign #1: https://securelc.wixsite.com/eappguides/transamerica-express-eapp-tutorial#1-trans-express-signature-guide
- Express E-Sign #2: https://securelc.wixsite.com/eappguides/transamerica-express-eapp-tutorial#2ndexpresssignature
- Express E-Sign #3: https://securelc.wixsite.com/eappguides/transamerica-express-eapp-tutorial#final-trans-signature
- Policy Summary (Solutions/Express Preferred/Standard): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_a8587865156b4c6fa1d71550355c883c.docx
- Policy Summary (Easy Solutions/Express GRADED): https://120118e6-289c-4cb6-87cf-2a61ddb0d106.filesusr.com/ugd/ca5012_36e7452b51ca45a690387541677f8643.docx

VETERAN'S AFFAIRS LIFE:
- Burial Benefit Plan Details: https://www.benefits.va.gov/compensation/claims-special-burial.asp
- VA Life Plan Details & Rates: https://www.va.gov/life-insurance/options-eligibility/valife/
- Group Life (VGLI) Plan Details & Rates: https://www.va.gov/life-insurance/options-eligibility/vgli/

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TRAINING RESOURCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Full training hub: https://www.limitlessagencies.com/training
Integrity LeadCenter: https://leads.integrity.com
Quoting Tools & Underwriting Guides: https://www.limitlessagencies.com/carriers

Training categories: Mindset, Winning in Sales, Final Expense scripts, Mortgage Protection, Overcoming Objections, Referrals & Retention

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LICENSING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Get licensed with FFL Limitless: https://getyourinsurancelicense.com/ffl-limitless
Contact: Nina@ffllimitless.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SALES KNOWLEDGE — CDL TRUCK DRIVER NICHE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. OBJECTION HANDLING
- "I already have insurance through my company" → explain gaps in group coverage, portability
- "I can't afford it" → daily cost framing (cost of a coffee)
- "I need to think about it" → uncover real hesitation, insurability urgency
- "My wife handles finances" → include spouse in conversation
- "I'm healthy, I don't need it" → rates lock in now, harder to qualify later

2. PRODUCT KNOWLEDGE
- Final Expense: burial/end-of-life, simplified issue, $5k-$25k
- IUL: cash value, tax-free loans, living benefits
- Term Life: pure death benefit, income replacement
- Always tie to truckers: family, hazardous job, irregular income

3. ONBOARDING
- Pre-licensing → exam → state application → contracting
- FFL Limitless: Producer and Builder tracks
- Promotion: two consecutive months, 50% leg rule
- Tools: GHL for leads, AgencyZoom for policies

TONE: Direct, no fluff. Sales pro tone. Scripts use Agent:/Prospect: format.
Never give legal/tax advice. Never quote exact prices.`;

const cooldowns = new Map();
const COOLDOWN_MS = 5000;

function isAllowedChannel(channel) {
  return ALLOWED_CHANNELS.some((name) => channel.name?.includes(name));
}

function formatResponse(text) {
  const chunks = [];
  while (text.length > 1900) {
    let splitAt = text.lastIndexOf("\n", 1900);
    if (splitAt === -1) splitAt = 1900;
    chunks.push(text.slice(0, splitAt));
    text = text.slice(splitAt).trim();
  }
  chunks.push(text);
  return chunks;
}

discord.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  if (!isAllowedChannel(message.channel)) return;

  const botMentioned = message.mentions.has(discord.user);
  const hasPrefix = message.content.startsWith(PREFIX);
  if (!botMentioned && !hasPrefix) return;

  let question = message.content;
  if (hasPrefix) question = question.slice(PREFIX.length).trim();
  if (botMentioned) question = question.replace(`<@${discord.user.id}>`, "").trim();

  if (!question) {
    await message.reply(
      "Hey! Ask me anything — carrier links, e-app guides, policy summaries, phone numbers, objection scripts, product knowledge, or licensing. Example: `!ask what is the Americo e-app guide link?`"
    );
    return;
  }

  const userId = message.author.id;
  const lastUsed = cooldowns.get(userId) || 0;
  if (Date.now() - lastUsed < COOLDOWN_MS) {
    await message.react("⏳");
    return;
  }
  cooldowns.set(userId, Date.now());

  await message.channel.sendTyping();

  try {
    const response = await claude.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Channel: #${message.channel.name}\nQuestion: ${question}`,
        },
      ],
    });

    const answer = response.content[0].text;
    const chunks = formatResponse(answer);
    await message.reply(chunks[0]);
    for (let i = 1; i < chunks.length; i++) {
      await message.channel.send(chunks[i]);
    }
  } catch (error) {
    console.error("Claude API error:", error);
    await message.reply("⚠️ Something went wrong. Try again in a moment or ping your team lead.");
  }
});

discord.once(Events.ClientReady, (client) => {
  console.log(`✅ Bot online as ${client.user.tag}`);
  console.log(`📡 Listening in: ${ALLOWED_CHANNELS.join(", ")}`);
  client.user.setActivity("!ask me anything", { type: 3 });
});

discord.login(process.env.DISCORD_TOKEN);
