
Parse.Cloud.define('creerFournisseur', async (request) => {
  const { nom, email, number, address } = request.params;

  const Fournisseur = new Parse.Object('Fournisseurs');
  Fournisseur.set('nom', nom);
  Fournisseur.set('email', email || '');
  Fournisseur.set('number', number || '');  
  Fournisseur.set('address', address || ''); 

  await Fournisseur.save(null, { useMasterKey: true });
  return { success: true, data: { _id: Fournisseur.id, nom, email, number, address } };
});

Parse.Cloud.define('listerFournisseurs', async () => {
  const query = new Parse.Query('Fournisseurs');
  const fournisseurs = await query.find({ useMasterKey: true });

  return {
    success: true,
    data: fournisseurs.map(f => ({
      _id: f.id,
      nom: f.get('nom'),
      email: f.get('email'),
      number: f.get('number'),
      address: f.get('address'),
    }))
  };
});


Parse.Cloud.define('modifierFournisseur', async (request) => {
  const { id, nom, email, number, address } = request.params;

  const query = new Parse.Query('Fournisseurs');
  const fournisseur = await query.get(id, { useMasterKey: true });

  if (nom !== undefined) fournisseur.set('nom', nom);
  if (email !== undefined) fournisseur.set('email', email);
  if (number !== undefined) fournisseur.set('number', number);
  if (address !== undefined) fournisseur.set('address', address);

  await fournisseur.save(null, { useMasterKey: true });
  return {
    success: true,
    data: {
      _id: fournisseur.id,
      nom: fournisseur.get('nom'),
      email: fournisseur.get('email'),
      number: fournisseur.get('number'),
      address: fournisseur.get('address'),
    }
  };
});


Parse.Cloud.define('supprimerFournisseur', async (request) => {
  const { id } = request.params;

  const query = new Parse.Query('Fournisseurs');
  const fournisseur = await query.get(id, { useMasterKey: true });
  await fournisseur.destroy({ useMasterKey: true });

  return { success: true, message: 'Fournisseur supprimé' };
});