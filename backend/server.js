const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/generate-brand', async (req, res) => {
  const { businessName, industry, description, targetAudience, tone } = req.body;

  // Endpoint structure ready for IBM Granite / watsonx.ai SDK integration
  try {
    res.json({
      slogans: [
        `Empowering ${industry || 'Creators'} with ${businessName}`,
        `Smart. Effortless. ${businessName}.`,
        `The Future of ${industry || 'Business'} Starts Here`
      ],
      socialPosts: [
        {
          platform: "Instagram",
          caption: `Ready to elevate your workflow? Meet ${businessName}! Designed with passion and built for performance. Drop a comment below! #${businessName?.replace(/\s+/g, '')} #Innovation`
        },
        {
          platform: "LinkedIn",
          caption: `We are thrilled to introduce ${businessName} — an innovative approach to modern ${industry || 'solutions'}. Built to deliver seamless experiences and top-tier reliability.`
        }
      ],
      productDescription: `${businessName} is engineered to simplify workflow for ${targetAudience || 'modern teams'}.`,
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

app.listen(PORT, () => {
  console.log(`⚡ BrandForge AI Backend running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('⚡ BrandForge AI Backend API is running! courtesy of MIZZO BARKLEY');
});