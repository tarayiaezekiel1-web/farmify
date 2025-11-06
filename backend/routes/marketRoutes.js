// backend/routes/marketDataRoutes.js
import express from "express";
import axios from "axios";

const router = express.Router();

// World Bank API URLs
const indicators = {
  cerealProduction: "AG.PRD.CREL.MT",
  agriLand: "AG.LND.AGRI.ZS",
  fertilizer: "AG.CON.FERT.ZS",
  agriGDP: "NV.AGR.TOTL.ZS",
  ruralPopulation: "SP.RUR.TOTL.ZS"
};

const buildUrl = (indicator) => 
  `https://api.worldbank.org/v2/country/KE/indicator/${indicator}?format=json`;

router.get("/", async (req, res) => {
  try {
    const dataPromises = Object.entries(indicators).map(async ([key, code]) => {
      const response = await axios.get(buildUrl(code));
      const latest = response.data[1][0]; // latest available year
      return { [key]: { value: latest.value, year: latest.date } };
    });

    const results = await Promise.all(dataPromises);
    const merged = Object.assign({}, ...results);

    res.json({
      success: true,
      data: merged
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
