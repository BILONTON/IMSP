

Parse.Cloud.define('getDashboardStats', async () => {

  const queryProduits = new Parse.Query('Produits');
  queryProduits.include('categorie');
  const produits = await queryProduits.find({ useMasterKey: true });

  const totalProduits = produits.length;

  const totalStock = produits.reduce((acc, p) => acc + (p.get('stock') || 0), 0);

  const outOfStock = produits
    .filter(p => (p.get('stock') || 0) === 0)
    .map(p => ({
      _id: p.id,
      nom: p.get('nom'),
      categorie: p.get('categorie') ? { nom: p.get('categorie').get('nom') } : null,
    }));

  const lowStock = produits
    .filter(p => (p.get('stock') || 0) > 0 && (p.get('stock') || 0) <= 5)
    .map(p => ({
      _id: p.id,
      nom: p.get('nom'),
      stock: p.get('stock'),
      categorie: p.get('categorie') ? { nom: p.get('categorie').get('nom') } : null,
    }));

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const queryOrders = new Parse.Query('Orders');
  queryOrders.greaterThanOrEqualTo('createdAt', today);
  queryOrders.lessThan('createdAt', tomorrow);
  queryOrders.include('produit');
  const ordersToday = await queryOrders.find({ useMasterKey: true });

  const orderToday = ordersToday.length;

  const revenueToday = ordersToday.reduce((acc, o) => acc + (o.get('total') || 0), 0);

  const queryAllOrders = new Parse.Query('Orders');
  queryAllOrders.include('produit');
  const allOrders = await queryAllOrders.find({ useMasterKey: true });

  const salesMap = {};
  allOrders.forEach(o => {
    const produit = o.get('produit');
    if (!produit) return;
    const id = produit.id;
    if (!salesMap[id]) {
      salesMap[id] = { _id: id, produit: { nom: produit.get('nom') }, totalVendu: 0, revenue: 0 };
    }
    salesMap[id].totalVendu += o.get('quantite') || 0;
    salesMap[id].revenue += o.get('total') || 0;
  });

  const highestSale = Object.values(salesMap)
    .sort((a, b) => b.totalVendu - a.totalVendu)
    .slice(0, 5);

  return {
    success: true,
    data: { totalProduits, totalStock, orderToday, revenueToday, outOfStock, lowStock, highestSale }
  };
});