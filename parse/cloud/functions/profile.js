
Parse.Cloud.define('obtenirProfil', async (request) => {
  const { userId } = request.params;

  const query = new Parse.Query(Parse.User);
  const user = await query.get(userId, { useMasterKey: true });

  return {
    success: true,
    data: {
      _id: user.id,
      name: user.get('name'),
      email: user.get('email'),
      address: user.get('address'),
      role: user.get('role'),
    }
  };
});


Parse.Cloud.define('mettreAJourProfil', async (request) => {
  const { userId, name, email, address, password } = request.params;

  const query = new Parse.Query(Parse.User);
  const user = await query.get(userId, { useMasterKey: true });

  if (name !== undefined) user.set('name', name);
  if (address !== undefined) user.set('address', address);

  if (password && password.trim() !== '') {
    user.set('password', password);
  }

  await user.save(null, { useMasterKey: true });

  return {
    success: true,
    data: {
      _id: user.id,
      name: user.get('name'),
      email: user.get('email'),
      address: user.get('address'),
      role: user.get('role'),
    }
  };
});