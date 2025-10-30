const express = require('express');
const axios = require('axios');
const router = express.Router();
const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY;
router.get('/current', async (req, res) => {
  const { q, lat, lon } = req.query;
  try {
    let url;
    if (q)
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        q
      )}&appid=${KEY}&units=metric`;
    else if (lat && lon)
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric`;
    else return res.status(400).json({ error: 'Provide q or lat/lon' });

    const resp = await axios.get(url);
    res.json(resp.data);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching current weather' });
  }
});

router.get('/5day', async (req, res) => {
  const { q, lat, lon } = req.query;
  try {
    let url;
    if (q)
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        q
      )}&appid=${KEY}&units=metric`;
    else if (lat && lon)
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric`;
    else return res.status(400).json({ error: 'Provide q or lat/lon' });

    const resp = await axios.get(url);
    const list = resp.data.list;
    const days = {};

    list.forEach(item => {
      const date = item.dt_txt.split(' ')[0];
      if (!days[date]) days[date] = [];
      days[date].push(item);
    });

    const result = Object.keys(days)
      .slice(0, 5)
      .map(date => {
        const items = days[date];
        const midday =
          items.find(i => i.dt_txt.includes('12:00:00')) ||
          items[Math.floor(items.length / 2)];
        return {
          date,
          temp: midday.main.temp,
          weather: midday.weather[0],
          wind: midday.wind,
          humidity: midday.main.humidity
        };
      });

    res.json({ city: resp.data.city, list: result });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching forecast' });
  }
});

module.exports = router;
