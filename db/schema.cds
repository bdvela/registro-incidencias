namespace registro_incidencias;

entity Incidents {
  key ID         : UUID;
      description: String(500);
      equipmentId: String(50);
      status     : String(30);
      createdBy  : String(100);
      createdAt  : Timestamp;
}
