
Parse.Cloud.define('creerOrder', async (request) => {
  const { produit, quantite, total } = request.params;
 
  const queryProduit = new Parse.Query('Produits');
  const produitObj = await queryProduit.get(produit, { useMasterKey: true });

  const stockActuel = produitObj.get('stock') || 0;
  if (quantite > stockActuel) {
    throw new Error('Stock insuffisant');
  }

  const Order = new Parse.Object('Orders');

  const ProduitClass = Parse.Object.extend('Produits');
  const produitRef = new ProduitClass();
  produitRef.id = produit;
  Order.set('produit', produitRef);

  Order.set('quantite', Number(quantite));
  Order.set('total', Number(total));

  if (request.user) {
    Order.set('user', request.user);
  }

  await Order.save(null, { useMasterKey: true });

  produitObj.set('stock', stockActuel - quantite);
  await produitObj.save(null, { useMasterKey: true });

  return { success: true, data: { _id: Order.id } };
});

Parse.Cloud.define('listerOrders', async () => {
  const query = new Parse.Query('Orders');
  query.include('produit');              
  query.include('produit.categorie');   
  query.include('user');                
  query.descending('createdAt');

  const orders = await query.find({ useMasterKey: true });

  return {
    success: true,
    data: orders.map(o => ({
      _id: o.id,
      produit: o.get('produit') ? {
        _id: o.get('produit').id,
        nom: o.get('produit').get('nom'),
        categorie: o.get('produit').get('categorie') ? {
          _id: o.get('produit').get('categorie').id,
          nom: o.get('produit').get('categorie').get('nom'),
        } : null,
      } : null,
      quantite: o.get('quantite'),
      total: o.get('total'),
      user: o.get('user') ? {
        _id: o.get('user').id,
        name: o.get('user').get('name'),   
      } : null,
      createdAt: o.createdAt,
    }))
  };
});