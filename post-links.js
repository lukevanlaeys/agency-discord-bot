require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const discord = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

const LINKS = {
  "links-and-resources": [
    { content: `📋 **AGENT QUICK LINKS — Limitless Agency Hub**\nhttps://www.limitlessagencies.com` },
    {
      content: `📞 **CARRIER PHONE NUMBERS**\n\n` +
        `**Aetna:** (866) 272-6630\n**Athene:** (888) 266-8489\n**American-Amicable:** (800) 736-7311\n` +
        `**Americo:** (800) 231-0801\n**Corebridge:** (877) 399-7747\n**Ethos:** (877) 913-8467\n` +
        `**F&G:** (800) 445-6758\n**Mutual of Omaha:** (800) 775-7896\n**National Life Group:** (800) 906-3310\n**Transamerica:** (877) 234-4848`
    },
    {
      content: `💻 **CARRIER QUOTE LINKS**\n\n` +
        `**Americo:** https://account.americoagent.com/Identity/Account/Login/?returnUrl=https%3a%2f%2ftools.americoagent.com%2f\n` +
        `**Mutual of Omaha:** https://www3.mutualofomaha.com/mobile-quotes/#/home\n` +
        `**American-Amicable:** https://www.insuranceapplication.com/cgi/webapp/mlogin.aspx\n` +
        `**Corebridge:** https://www.connext.corebridgefinancial.com/life/connext-portal/public/login\n` +
        `**Aetna:** https://www.aetnaseniorproducts.com/ssi/index.html\n` +
        `**Ethos:** https://agents.ethoslife.com/login\n` +
        `**Transamerica:** https://www.transamerica.com/login/financial-professional\n` +
        `**National Life Group:** https://www.nationallife.com/agent/auth/login\n` +
        `**F&G:** https://saleslink.fglife.com\n` +
        `**Athene:** https://www.athene.com/producer/login`
    },
    {
      content: `📝 **CARRIER E-APP LINKS**\n\n` +
        `**Americo:** https://account.americoagent.com/Identity/Account/Login/?returnUrl=https%3a%2f%2ftools.americoagent.com%2f\n` +
        `**Mutual of Omaha:** https://www3.mutualofomaha.com/OktaSpaRegistration/home\n` +
        `**American-Amicable:** https://www.insuranceapplication.com/cgi/WebappMobile/login.aspx\n` +
        `**Corebridge:** https://www.connext.corebridgefinancial.com/life/connext-portal/public/login\n` +
        `**Aetna:** https://www.aetnaseniorproducts.com/ssi/index.html\n` +
        `**Ethos:** https://agents.ethoslife.com/login\n` +
        `**Transamerica:** https://secure.transamerica.com/login/sign-in/login.html\n` +
        `**National Life Group:** https://www.nationallife.com/agent/auth/login\n` +
        `**F&G:** https://saleslink.fglife.com\n` +
        `**Athene:** https://www.athene.com/producer/login\n` +
        `**InstaBrain:** https://portal.instabrain.io/Account/Login`
    },
  ],
  "script-bank": [
    {
      content: `📖 **E-APP GUIDES & POLICY SUMMARIES**\nhttps://mytrustedadvisor.wixsite.com/eappguides\n\n` +
        `Step-by-step e-app and e-signature guides for every carrier, plus downloadable policy summaries.`
    },
    {
      content: `**AETNA E-APP GUIDES**\n` +
        `• E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/aetna-eapp-tutorial\n` +
        `• E-Signature Guide: https://securelc.wixsite.com/eappguides/aetna-eapp-tutorial#aetna-signature-code`
    },
    {
      content: `**AMERICO E-APP GUIDES**\n` +
        `• E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/americo-eapp-tutorial\n` +
        `• E-Signature #1: https://securelc.wixsite.com/eappguides/americo-eapp-tutorial#americo-esign-1\n` +
        `• E-Signature #2: https://securelc.wixsite.com/eappguides/americo-eapp-tutorial#americoesign2`
    },
    {
      content: `**AMERICAN-AMICABLE E-APP GUIDES**\n` +
        `• E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/amam-eapp-tutorial\n` +
        `• E-Signature Guide: https://securelc.wixsite.com/eappguides/amam-eapp-tutorial#amam-signature-guide`
    },
    {
      content: `**COREBRIDGE E-APP GUIDES**\n` +
        `• E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/corebridge-eapp-tutorial\n` +
        `• E-Signature #1: https://securelc.wixsite.com/eappguides/corebridge-eapp-tutorial#esign-1\n` +
        `• E-Signature #2: https://securelc.wixsite.com/eappguides/corebridge-eapp-tutorial#esign-2`
    },
    {
      content: `**MUTUAL OF OMAHA E-APP GUIDES**\n` +
        `• E-App Guide: https://mytrustedadvisor.wixsite.com/eappguides/mutual-eapp-tutorial\n` +
        `• E-Sign #1 (HIPAA): https://securelc.wixsite.com/eappguides/mutual-eapp-tutorial#hippasignature\n` +
        `• E-Sign #2 (Final): https://securelc.wixsite.com/eappguides/mutual-eapp-tutorial#esignguide2`
    },
    {
      content: `**TRANSAMERICA E-APP GUIDES**\n` +
        `• Solutions E-App: https://mytrustedadvisor.wixsite.com/eappguides/transamerica-solutions-eapp-guide\n` +
        `• Express E-App: https://mytrustedadvisor.wixsite.com/eappguides/transamerica-express-eapp-tutorial`
    },
    {
      content: `**LIBERTY BANKERS | ROYAL NEIGHBORS | NATIONAL LIFE GROUP E-APP GUIDES**\n` +
        `• Liberty Bankers: https://mytrustedadvisor.wixsite.com/eappguides/liberty-bankers\n` +
        `• Royal Neighbors: https://mytrustedadvisor.wixsite.com/eappguides/royal-neighbors-eapp-tutorial\n` +
        `• National Life Group: https://securelc.wixsite.com/eappguides/producttraining`
    },
  ],
  "loom-training-library": [
    { content: `🎓 **TRAINING HUB — All Resources**\nhttps://www.limitlessagencies.com/training` },
    {
      content: `🧠 **MINDSET & SALES**\n• Mastering Your Mindset\n• Winning in Sales\n• New Agent Success Secrets\n👉 https://www.limitlessagencies.com/training`
    },
    {
      content: `💼 **FINAL EXPENSE TRAINING**\n• Explaining Final Expense\n• Script and Sale\n• 3-Option Close\n• Closing Like a Pro\n👉 https://www.limitlessagencies.com/training`
    },
    {
      content: `💬 **OBJECTION HANDLING TRAINING**\n• Objections Workshop\n• Rapid Fire Objections\n• "I Need to Think About It"\n• Banking/Social Security Objection\n👉 https://www.limitlessagencies.com/training`
    },
    {
      content: `🤝 **REFERRALS & RETENTION**\n• Referral Masterclass\n• Relationship-Driven Sales\n• Building Rapport\n👉 https://www.limitlessagencies.com/training`
    },
  ],
  "licensing-help": [
    { content: `🪪 **GET YOUR INSURANCE LICENSE WITH FFL LIMITLESS**\nhttps://getyourinsurancelicense.com/ffl-limitless` },
    { content: `📧 **QUESTIONS? Contact Nina directly:**\nNina@ffllimitless.com` },
    {
      content: `📋 **LICENSING STEPS**\n\n1️⃣ Complete your state pre-licensing course\n2️⃣ Pass the state licensing exam\n3️⃣ Submit your state license application\n4️⃣ Complete FFL Limitless contracting\n5️⃣ Get appointed with carriers\n\n❓ Ask the bot: \`!ask how do I get licensed in [your state]\``
    },
  ],
};

discord.once("ready", async (client) => {
  console.log(`✅ Logged in as ${client.user.tag}`);
  console.log("📤 Posting links to channels...\n");

  const guild = client.guilds.cache.first();
  if (!guild) { console.error("❌ No server found."); process.exit(1); }

  for (const [channelName, messages] of Object.entries(LINKS)) {
    const channel = guild.channels.cache.find(c => c.name === channelName && c.isTextBased());
    if (!channel) { console.log(`⚠️  #${channelName} not found — skipping`); continue; }
    console.log(`📌 Posting to #${channelName}...`);
    for (const msg of messages) {
      await channel.send(msg.content);
      await new Promise(r => setTimeout(r, 800));
    }
    console.log(`✅ Done with #${channelName}`);
  }

  console.log("\n🎉 All done! Go pin the messages in each channel.");
  process.exit(0);
});

discord.login(process.env.DISCORD_TOKEN);
