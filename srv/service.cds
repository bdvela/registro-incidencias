using { registro_incidencias as db } from '../db/schema';

service IncidentService {
  @odata.draft.enabled
  entity Incidents as projection on db.Incidents;
}
