
Parse.Cloud.define('creerProduit', async (request) => {
  const { nom, description, prix, stock, categorie } = request.params;

  const Produit = new Parse.Object('Produits');
  Produit.set('nom', nom);
  Produit.set('description', description || '');
  Produit.set('prix', Number(prix));
  Produit.set('stock', Number(stock) || 0);   

  if (categorie) {
    const CatClass = Parse.Object.extend('Categories');
    const catRef = new CatClass();
    catRef.id = categorie;
    Produit.set('categorie', catRef);
  }

  await Produit.save(null, { useMasterKey: true });
  return { success: true, data: { _id: Produit.id, nom, description, prix, stock, categorie } };
});

Parse.Cloud.define('listerProduits', async () => {
  const query = new Parse.Query('Produits');
  query.include('categorie');
  const produits = await query.find({ useMasterKey: true });

  return {
    success: true,
    data: produits.map(p => ({
      _id: p.id,
      nom: p.get('nom'),
      description: p.get('description'),
      prix: p.get('prix'),
      stock: p.get('stock'),
      categorie: p.get('categorie') ? {
        _id: p.get('categorie').id,
        nom: p.get('categorie').get('nom'),
      } : null,
    }))
  };
});

Parse.Cloud.define('modifierProduit', async (request) => {
  const { id, nom, description, prix, stock, categorie } = request.params;

  const query = new Parse.Query('Produits');
  const produit = await query.get(id, { useMasterKey: true });

  if (nom !== undefined) produit.set('nom', nom);
  if (description !== undefined) produit.set('description', description);
  if (prix !== undefined) produit.set('prix', Number(prix));
  if (stock !== undefined) produit.set('stock', Number(stock));
  if (categorie) {
    const CatClass = Parse.Object.extend('Categories');
    const catRef = new CatClass();
    catRef.id = categorie;
    produit.set('categorie', catRef);
  }

  await produit.save(null, { useMasterKey: true });

  await produit.fetch({ useMasterKey: true });
  const cat = produit.get('categorie');

  return {
    success: true,
    data: {
      _id: produit.id,
      nom: produit.get('nom'),
      description: produit.get('description'),
      prix: produit.get('prix'),
      stock: produit.get('stock'),
      categorie: cat ? { _id: cat.id, nom: cat.get('nom') } : null,
    }
  };
});

Parse.Cloud.define('supprimerProduit', async (request) => {
  const { id } = request.params;

  const query = new Parse.Query('Produits');
  const produit = await query.get(id, { useMasterKey: true });
  await produit.destroy({ useMasterKey: true });

  return { success: true, message: 'Produit supprimé' };
});

Parse.Cloud.define('decrementerStock', async (request) => {
  const { produitId, quantite } = request.params;

  const query = new Parse.Query('Produits');
  const produit = await query.get(produitId, { useMasterKey: true });

  const stockActuel = produit.get('stock') || 0;
  if (quantite > stockActuel) {
    throw new Error('Stock insuffisant');
  }

  produit.set('stock', stockActuel - quantite);
  await produit.save(null, { useMasterKey: true });

  return { success: true, stockRestant: stockActuel - quantite };
});