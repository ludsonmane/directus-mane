// extensions/hooks/reservation-validate/index.js
module.exports = {
  'items.create.before': {
    reservations: async ({ payload, context }) => {
      const { database } = context;
      const { unit, area, starts_at, ends_at, party_size, status } = payload;

      // horário
      if (ends_at && starts_at && new Date(ends_at) <= new Date(starts_at)) {
        throw new Error('Horário inválido (fim <= início)');
      }

      // área pertence à unidade
      const areaRow = await database.from('areas').select(['id','unit','capacity']).where({ id: area }).first();
      if (!areaRow) throw new Error('Área inválida');
      if (String(areaRow.unit) !== String(unit)) {
        throw new Error('Área não pertence à unidade selecionada');
      }

      // capacidade
      const existing = await database.from('reservations')
        .select(['party_size', 'status'])
        .where({ area, starts_at })
        .whereNot({ status: 'canceled' });

      const total = (existing || []).reduce((acc, r) => acc + (r.party_size || 0), 0);
      if ((total + (party_size || 0)) > (areaRow.capacity || 0)) {
        throw new Error('Capacidade esgotada para este horário/área');
      }

      // flags
      payload.active = status !== 'canceled';
      if (!payload.code) {
        payload.code = Math.random().toString(16).slice(2, 8).toUpperCase();
      }
    },
  },
};
