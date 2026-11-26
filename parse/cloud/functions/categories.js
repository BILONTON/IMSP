
Parse.Cloud.define('creerCategorie', async (request) => {
  const { nom, description } = request.params;

  const Categorie = new Parse.Object('Categories');
  Categorie.set('nom', nom);
  Categorie.set('description', description || '');

  await Categorie.save(null, { useMasterKey: true });
  return { success: true, data: { _id: Categorie.id, nom, description } };
});


Parse.Cloud.define('listerCategories', async () => {
  const query = new Parse.Query('Categories');
  const categories = await query.find({ useMasterKey: true });

  return {
    success: true,
    data: categories.map(c => ({
      _id: c.id,            
      nom: c.get('nom'),
      description: c.get('description'),
    }))
  };
});


Parse.Cloud.define('modifierCategorie', async (request) => {
  const { id, nom, description } = request.params;

  const query = new Parse.Query('Categories');
  const categorie = await query.get(id, { useMasterKey: true });

  if (nom) categorie.set('nom', nom);
  if (description !== undefined) categorie.set('description', description);

  await categorie.save(null, { useMasterKey: true });
  return {
    success: true,
    data: { _id: categorie.id, nom: categorie.get('nom'), description: categorie.get('description') }
  };
});



Parse.Cloud.define('supprimerCategorie', async (request) => {
  const { id } = request.params;

  const query = new Parse.Query('Categories');
  const categorie = await query.get(id, { useMasterKey: true });
  await categorie.destroy({ useMasterKey: true });

  return { success: true, message: 'Catégorie supprimée' };
});