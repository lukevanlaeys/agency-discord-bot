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
  "wins-and-closes",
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
E-APP GUIDES (mytrustedadvisor.wixsite.com/eappguides)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Full Hub: https://mytrustedadvisor.wixsite.com/eappguides
Aetna: https://mytrustedadvisor.wixsite.com/eappguides/aetna-eapp-tutorial
Americo: https://mytrustedadvisor.wixsite.com/eappguides/americo-eapp-tutorial
American-Amicable: https://mytrustedadvisor.wixsite.com/eappguides/amam-eapp-tutorial
Corebridge: https://mytrustedadvisor.wixsite.com/eappguides/corebridge-eapp-tutorial
Mutual of Omaha: https://mytrustedadvisor.wixsite.com/eappguides/mutual-eapp-tutorial
Transamerica Solutions: https://mytrustedadvisor.wixsite.com/eappguides/transamerica-solutions-eapp-guide
Transamerica Express: https://mytrustedadvisor.wixsite.com/eappguides/transamerica-express-eapp-tutorial
Liberty Bankers: https://mytrustedadvisor.wixsite.com/eappguides/liberty-bankers
Royal Neighbors: https://mytrustedadvisor.wixsite.com/eappguides/royal-neighbors-eapp-tutorial
National Life Group: https://securelc.wixsite.com/eappguides/producttraining

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TRAINING RESOURCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Full training hub: https://www.limitlessagencies.com/training
Licensing: https://getyourinsurancelicense.com/ffl-limitless
Contact Nina: Nina@ffllimitless.com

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

// ── Win tracking ──────────────────────────────────────────────────────────────
// Format: Carrier/Product - $AP - MM/DD
const WIN_REGEX = /(.+?)\s*-\s*\$?([\d,]+)\s*(?:AP)?\s*-\s*(\d{1,2}\/\d{1,2})/i;

// In-memory store: { userId: { username, wins: [{carrier, ap, date}] } }
const dailyWins = new Map();

function resetDailyWins() {
  dailyWins.clear();
  console.log("🔄 Daily wins reset");
}

function parseWin(content, author) {
  const match = content.match(WIN_REGEX);
  if (!match) return null;
  const carrier = match[1].trim();
  const ap = parseFloat(match[2].replace(/,/g, ""));
  const date = match[3].trim();
  if (isNaN(ap)) return null;
  return { carrier, ap, date, username: author.username, userId: author.id };
}

function buildLeaderboard() {
  if (dailyWins.size === 0) return null;

  // Sort by total AP descending
  const sorted = [...dailyWins.values()].sort((a, b) => {
    const totalA = a.wins.reduce((s, w) => s + w.ap, 0);
    const totalB = b.wins.reduce((s, w) => s + w.ap, 0);
    return totalB - totalA;
  });

  const medals = ["🥇", "🥈", "🥉"];
  const totalAgencyAP = sorted.reduce((s, a) => s + a.wins.reduce((ss, w) => ss + w.ap, 0), 0);
  const totalPolicies = sorted.reduce((s, a) => s + a.wins.length, 0);

  let board = `🏆 **END OF DAY LEADERBOARD** — ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}\n`;
  board += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  sorted.forEach((agent, i) => {
    const totalAP = agent.wins.reduce((s, w) => s + w.ap, 0);
    const medal = medals[i] || `**${i + 1}.**`;
    board += `${medal} **${agent.username}**\n`;
    board += `   💰 $${totalAP.toLocaleString()} AP | 📋 ${agent.wins.length} ${agent.wins.length === 1 ? "policy" : "policies"}\n`;
    agent.wins.forEach(w => {
      board += `   └ ${w.carrier} — $${w.ap.toLocaleString()} AP — ${w.date}\n`;
    });
    board += "\n";
  });

  board += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  board += `📊 **Agency Total:** $${totalAgencyAP.toLocaleString()} AP | ${totalPolicies} ${totalPolicies === 1 ? "policy" : "policies"}\n`;
  board += `🔥 Let's get it again tomorrow!`;

  return board;
}

// ── Schedule leaderboard at 9PM MST (UTC-7) = 4:00 AM UTC ────────────────────
function scheduleLeaderboard(channel) {
  const now = new Date();
  // Post at 9PM MST = 04:00 UTC next day
  const next9PM = new Date();
  next9PM.setUTCHours(4, 0, 0, 0);
  if (next9PM <= now) next9PM.setUTCDate(next9PM.getUTCDate() + 1);

  const msUntil = next9PM - now;
  console.log(`⏰ Leaderboard scheduled in ${Math.round(msUntil / 1000 / 60)} minutes`);

  setTimeout(async () => {
    const board = buildLeaderboard();
    if (board) {
      await channel.send(board);
    } else {
      await channel.send(`📊 **END OF DAY** — No wins logged today. Go get some tomorrow! 💪`);
    }
    resetDailyWins();
    // Schedule next day
    scheduleLeaderboard(channel);
  }, msUntil);
}

// ── Cooldown ──────────────────────────────────────────────────────────────────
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

// ── Message handler ───────────────────────────────────────────────────────────
discord.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  // Win tracking in #wins-and-closes
  if (message.channel.name?.includes("wins-and-closes")) {
    const win = parseWin(message.content, message.author);
    if (win) {
      if (!dailyWins.has(win.userId)) {
        dailyWins.set(win.userId, { username: win.username, wins: [] });
      }
      dailyWins.get(win.userId).wins.push({
        carrier: win.carrier,
        ap: win.ap,
        date: win.date,
      });
      await message.react("🔥");
      return;
    }
  }

  if (!isAllowedChannel(message.channel)) return;

  const botMentioned = message.mentions.has(discord.user);
  const hasPrefix = message.content.startsWith(PREFIX);
  if (!botMentioned && !hasPrefix) return;

  let question = message.content;
  if (hasPrefix) question = question.slice(PREFIX.length).trim();
  if (botMentioned) question = question.replace(`<@${discord.user.id}>`, "").trim();

  if (!question) {
    await message.reply(
      "Hey! Ask me anything — carrier links, e-app guides, objection scripts, product knowledge, or licensing. Example: `!ask what is the Americo e-app guide?`"
    );
    return;
  }

  const userId = message.author.id;
  const lastUsed = cooldowns.get(userId) || 0;
  if (Date.now() - lastUsed < COOLDOWN_MS) { await message.react("⏳"); return; }
  cooldowns.set(userId, Date.now());

  await message.channel.sendTyping();

  try {
    const response = await claude.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: `Channel: #${message.channel.name}\nQuestion: ${question}` }],
    });

    const answer = response.content[0].text;
    const chunks = formatResponse(answer);
    await message.reply(chunks[0]);
    for (let i = 1; i < chunks.length; i++) await message.channel.send(chunks[i]);
  } catch (error) {
    console.error("Claude API error:", error);
    await message.reply("⚠️ Something went wrong. Try again in a moment.");
  }
});

// ── Ready ─────────────────────────────────────────────────────────────────────
discord.once(Events.ClientReady, async (client) => {
  console.log(`✅ Bot online as ${client.user.tag}`);
  console.log(`📡 Listening in: ${ALLOWED_CHANNELS.join(", ")}`);
  client.user.setActivity("!ask me anything", { type: 3 });

  // Find #wins-and-closes and schedule the leaderboard
  const guild = client.guilds.cache.first();
  if (guild) {
    const winsChannel = guild.channels.cache.find(c => c.name?.includes("wins-and-closes"));
    if (winsChannel) {
      scheduleLeaderboard(winsChannel);
      console.log(`🏆 Leaderboard scheduled for 9PM MST in #${winsChannel.name}`);
    }
  }
});

discord.login(process.env.DISCORD_TOKEN);
