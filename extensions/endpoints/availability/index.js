// extensions/endpoints/availability/index.js
module.exports = function registerEndpoint(router, { database }) {
  router.get('/', async (req, res, next) => {
    try {
      const { unit, area, date } = req.query;
      if (!unit || !area || !date) return res.status(400).json({ error: 'unit, area, date são obrigatórios' });

      // TODO: ler area_hours/area_overrides e gerar slots reais
      // Exemplo estático:
      const slots = [
        { starts_at: `${date}T18:00:00.000Z`, ends_at: `${date}T19:00:00.000Z`, capacity_total: 10, capacity_left: 4 },
        { starts_at: `${date}T19:00:00.000Z`, ends_at: `${date}T20:00:00.000Z`, capacity_total: 10, capacity_left: 2 },
      ];

      res.json({ unit, area, date, slots });
    } catch (e) {
      next(e);
    }
  });
};
