const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('⚡ BrandForge AI Backend API is running! courtesy of MIZZO BARKLEY');
});

app.post('/api/generate-brand', async (req, res) => {
  const { businessName, industry, description, targetAudience, tone } = req.body;

  const name = businessName || 'BrandForge Partner';
  const ind = industry || 'Innovation';
  const audience = targetAudience || 'valued customers';
  const brandTone = tone ? tone.toLowerCase() : 'professional';
  const hashtag = name.replace(/\s+/g, '');

  try {
    res.json({
      brandSummary: `${name} is positioned as a ${brandTone} ${ind} provider focused on delivering high-value solutions to ${audience}.`,
      logoInitials: name.charAt(0).toUpperCase(),
      slogans: [
        `Reliable ${ind} Solutions You Can Trust.`,
        `Smart. Effortless. ${name}.`,
        `Powering the Future of ${ind}.`
      ],
      productDescription: `${name} provides an innovative approach to ${ind}. Tailored specifically for ${audience}, combining reliability, efficiency, and contemporary style.`,
      socialPosts: [
        {
          platform: "Facebook Post",
          caption: `📣 Exciting news! Meet ${name}. We are bringing top-tier ${ind} solutions straight to ${audience}. Check out our full offering today! 🚀`
        },
        {
          platform: "Instagram",
          caption: `✨ Ready to elevate your experience? Discover ${name}! Designed with passion and built for performance. Drop a comment below! 🚀 #${hashtag} #Innovation`
        },
        {
          platform: "LinkedIn",
          caption: `We are thrilled to introduce ${name} — an innovative approach to modern ${ind}. Built to deliver seamless experiences and top-tier reliability for ${audience}.`
        },
        {
          platform: "X (Twitter)",
          caption: `Say hello to ${name}! 👋 Transforming the way you think about ${ind}. Quick, effective, and reliable. #LaunchDay`
        }
      ],
      campaigns: [
        {
          platform: "Google Ad Copy",
          caption: `Headline: Upgrade to ${name} Today\nDescription: Leading ${ind} solutions designed for ${audience}. Fast, reliable, and scalable.`
        },
        {
          platform: "Email Launch Campaign",
          caption: `Subject: Welcome to the Future of ${ind} with ${name}!\n\nHi [First Name],\n\nWe are excited to share ${name} with you. ${description || 'Our mission is to empower your daily workflow with seamless technology.'}\n\nBest regards,\nThe ${name} Team`
        }
      ],
      colorPalette: [
        { name: "Primary Brand", hex: "#0F62FE" },
        { name: "Accent Blue", hex: "#4589FF" },
        { name: "Dark Neutral", hex: "#161616" },
        { name: "Light Background", hex: "#F4F4F4" },
        { name: "Highlight Gold", hex: "#F1C21B" }
      ]
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate brand assets." });
  }
});

// Run server locally when executed directly or when not on Vercel
if (require.main === module || process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`⚡ BrandForge AI Backend running on http://localhost:${PORT}`);
  });
}

// Export for Vercel serverless deployment
module.exports = app;