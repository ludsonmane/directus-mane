# Directus (MySQL Railway) + Código no VSCode

## Rodar
1) `docker compose up`
2) Abra http://localhost:8055 e crie o admin
3) (Opcional, aplicar modelo de dados automaticamente)
   ```bash
   docker compose exec directus directus schema apply /directus/extensions/schema.yaml -y
   ```

Se der erro no apply, dá pra criar as collections pelo painel (Settings → Data Model) usando a referência abaixo.

## Pastas de código
- `extensions/hooks/reservation-validate/index.js` → validações de reservas (capacidade, horário, etc.)
- `extensions/endpoints/availability/index.js` → endpoint GET `/availability` que retorna slots (exemplo)

## Collections sugeridas
- units (name)
- areas (name, unit→units, capacity, slot_minutes, buffer_minutes, active)
- area_hours (area→areas, weekday 0-6, open_minutes, close_minutes, capacity_override?)
- area_overrides (area→areas, date, is_closed, open_minutes?, close_minutes?, capacity_override?)
- customers (name, email?, phone?)
- reservations (unit, area, customer?, starts_at, ends_at, party_size, status{'pending','confirmed','canceled'}, code unique, active)
- availability_slots (unit, area, starts_at, ends_at, capacity_total, capacity_reserved, is_open)

## Consumir no React
- REST: `POST /items/reservations`, `GET /items/areas` etc.
- GraphQL: `POST /graphql`
- Endpoint custom desta pasta: `GET /availability?unit=1&area=2&date=YYYY-MM-DD`

## Permissões
Settings → Roles & Permissions:
- Public: `reservations.create` (se front cria sem login), `read` nas coleções que listar
- Admin/Staff: CRUD total
