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
E-APP GUIDES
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
- "I can't afford it" → daily cost framing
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

// ── Win parsing ───────────────────────────────────────────────────────────────
// Flexible: catches any format with a dollar amount somewhere in the message
// Examples:
//   Americo FE - $1,200 AP - 06/15
//   Mutual of Omaha IUL $1853.40 06/11
//   Trans Term | 900 ap | 6/3
//   Just closed Americo FE for $1200!
const WIN_PATTERNS = [
  // Standard format: carrier - $amount - date
  /^(.+?)\s*[-|]\s*\$?([\d,]+(?:\.\d+)?)\s*(?:AP|ap)?\s*[-|]\s*(\d{1,2}\/\d{1,2})/i,
  // With AP label anywhere
  /^(.+?)\s+\$?([\d,]+(?:\.\d+)?)\s*(?:AP|ap)\s+(\d{1,2}\/\d{1,2})/i,
  // Amount then date no separator
  /^(.+?)\s+\$?([\d,]+(?:\.\d+)?)\s+(\d{1,2}\/\d{1,2})/i,
  // Loose: just needs carrier words + $ amount
  /^(.+?)\s+(?:for\s+)?\$?([\d,]+(?:\.\d+)?)/i,
];

// Known bot commands / non-win messages to ignore
const IGNORE_PATTERNS = [
  /^!ask/i,
  /^!win/i,
  /^@/,
  /^\?/,
  /^http/i,
];

function parseWin(content, author) {
  const trimmed = content.trim();

  // Skip bot commands and non-win messages
  if (IGNORE_PATTERNS.some(p => p.test(trimmed))) return null;

  // Must contain a dollar amount or number followed by AP to be a win
  if (!/\$[\d,]+|[\d,]+\s*AP/i.test(trimmed)) return null;

  for (const pattern of WIN_PATTERNS) {
    const match = trimmed.match(pattern);
    if (match) {
      const carrier = match[1].trim().replace(/^(just\s+closed|closed|sold|wrote)\s+/i, "");
      const ap = parseFloat(match[2].replace(/,/g, ""));
      const date = match[3] || new Date().toLocaleDateString("en-US", { month: "numeric", day: "numeric" });
      if (!isNaN(ap) && ap > 0 && carrier.length > 1) {
        return { carrier, ap, date, username: author.username, userId: author.id };
      }
    }
  }
  return null;
}

// ── Win storage ───────────────────────────────────────────────────────────────
// daily: resets every night after leaderboard
// weekly: resets every Sunday after weekly board
// monthly: resets last day of month after monthly board
const dailyWins = new Map();
const weeklyWins = new Map();
const monthlyWins = new Map();

function addWin(store, win) {
  if (!store.has(win.userId)) {
    store.set(win.userId, { username: win.username, wins: [] });
  }
  store.get(win.userId).wins.push({ carrier: win.carrier, ap: win.ap, date: win.date });
}

function buildBoard(store, title, emoji) {
  const medals = ["🥇", "🥈", "🥉"];
  const sorted = [...store.values()].sort((a, b) => {
    return b.wins.reduce((s, w) => s + w.ap, 0) - a.wins.reduce((s, w) => s + w.ap, 0);
  });

  const totalAP = sorted.reduce((s, a) => s + a.wins.reduce((ss, w) => ss + w.ap, 0), 0);
  const totalPolicies = sorted.reduce((s, a) => s + a.wins.length, 0);

  let board = `${emoji} **${title}**\n`;
  board += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (sorted.length === 0) {
    board += `No wins logged. Let's fix that.\n\n`;
  } else {
    sorted.forEach((agent, i) => {
      const agentAP = agent.wins.reduce((s, w) => s + w.ap, 0);
      const medal = medals[i] || `**${i + 1}.**`;
      board += `${medal} **${agent.username}**\n`;
      board += `   💰 $${agentAP.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AP | 📋 ${agent.wins.length} ${agent.wins.length === 1 ? "policy" : "policies"}\n`;
      agent.wins.forEach(w => {
        board += `   └ ${w.carrier} — $${w.ap.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AP — ${w.date}\n`;
      });
      board += "\n";
    });
  }

  board += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  board += `📊 **Agency Total:** $${totalAP.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AP | ${totalPolicies} ${totalPolicies === 1 ? "policy" : "policies"}\n`;
  board += `🔥 Let's get it again!`;
  return board;
}

// ── Scheduler ─────────────────────────────────────────────────────────────────
// All times in MST (UTC-7)
function getMSTDate() {
  const now = new Date();
  const mst = new Date(now.toLocaleString("en-US", { timeZone: "America/Denver" }));
  return mst;
}

function msUntilMST(hour, minute = 0) {
  const now = new Date();
  const mst = new Date(now.toLocaleString("en-US", { timeZone: "America/Denver" }));
  const target = new Date(mst);
  target.setHours(hour, minute, 0, 0);
  if (target <= mst) target.setDate(target.getDate() + 1);
  return target - mst;
}

function isLastDayOfMonth() {
  const mst = getMSTDate();
  const tomorrow = new Date(mst);
  tomorrow.setDate(mst.getDate() + 1);
  return tomorrow.getDate() === 1;
}

function isSunday() {
  return getMSTDate().getDay() === 0;
}

function getMonthName() {
  return getMSTDate().toLocaleString("en-US", { month: "long" });
}

function getWeekRange() {
  const mst = getMSTDate();
  const sunday = new Date(mst);
  sunday.setDate(mst.getDate() - mst.getDay());
  const start = sunday.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const end = mst.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${start} – ${end}`;
}

async function scheduleAll(channel) {
  // Daily at 9PM MST
  const scheduleDailyBoard = () => {
    const ms = msUntilMST(21, 0);
    console.log(`⏰ Daily board in ${Math.round(ms / 60000)} min`);
    setTimeout(async () => {
      const board = buildBoard(dailyWins, `END OF DAY LEADERBOARD — ${getMSTDate().toLocaleDateString("en-US", { month: "short", day: "numeric" })}`, "🏆");
      await channel.send(board);
      dailyWins.clear();
      console.log("✅ Daily board posted, wins reset");

      // Weekly board posts Sunday at 9PM after daily
      if (isSunday()) {
        const weekly = buildBoard(weeklyWins, `WEEKLY LEADERBOARD — ${getWeekRange()}`, "📅");
        await channel.send(weekly);
        weeklyWins.clear();
        console.log("✅ Weekly board posted");
      }

      // Monthly board posts last day of month at 9PM after daily
      if (isLastDayOfMonth()) {
        const monthly = buildBoard(monthlyWins, `MONTHLY LEADERBOARD — ${getMonthName()}`, "📆");
        await channel.send(monthly);
        monthlyWins.clear();
        console.log("✅ Monthly board posted");
      }

      scheduleDailyBoard();
    }, ms);
  };

  scheduleDailyBoard();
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
      addWin(dailyWins, win);
      addWin(weeklyWins, win);
      addWin(monthlyWins, win);
      await message.react("🔥");
      console.log(`🏆 Win logged: ${win.username} — ${win.carrier} $${win.ap} AP`);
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
    await message.reply("Hey! Ask me anything — carrier links, e-app guides, objection scripts, product knowledge, or licensing. Type `!ask` followed by your question.");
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
  client.user.setActivity("!ask me anything", { type: 3 });

  const guild = client.guilds.cache.first();
  if (guild) {
    const winsChannel = guild.channels.cache.find(c => c.name?.includes("wins-and-closes"));
    if (winsChannel) {
      await scheduleAll(winsChannel);
      console.log(`🏆 Daily/Weekly/Monthly boards scheduled in #${winsChannel.name}`);
    }
  }
});

discord.login(process.env.DISCORD_TOKEN);
