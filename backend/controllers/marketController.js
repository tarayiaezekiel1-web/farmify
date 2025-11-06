import axios from "axios";

export const getMarketData = async (req, res) => {
  try {
    const { commodity } = req.query;
    const API_KEY = process.env.MARKET_API_KEY;

    const response = await axios.get(
      `https://api.example.com/prices?commodity=${commodity}`,
      {
        headers: { "Authorization": `Bearer ${API_KEY}` }
      }
    );

    res.json({
      success: true,
      data: response.data
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
