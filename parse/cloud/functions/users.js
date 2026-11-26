
const verifierAdminUnique = async (id = null) => {
  const query = new Parse.Query(Parse.User);

  query.equalTo('role', 'admin');

  if (id) {
    query.notEqualTo('objectId', id);
  }

  const adminExistant = await query.first({ useMasterKey: true });

  if (adminExistant) {
    throw new Parse.Error(
      Parse.Error.VALIDATION_ERROR,
      'Un administrateur existe déjà. Deux utilisateurs ne peuvent pas avoir le rôle admin.'
    );
  }
};

Parse.Cloud.define('creerUser', async (request) => {
  const { name, email, password, address, role } = request.params;

  const roleFinal = (role || 'personnel').trim().toLowerCase();

  if (roleFinal === 'admin') {
    await verifierAdminUnique();
  }

  const user = new Parse.User();

  user.set('username', email);
  user.set('email', email);
  user.set('password', password);
  user.set('name', name);
  user.set('address', address || '');
  user.set('role', roleFinal);
  user.set('actif', true);

  await user.signUp(null, { useMasterKey: true });

  return {
    success: true,
    data: {
      _id: user.id,
      name: user.get('name'),
      email: user.get('email'),
      address: user.get('address'),
      role: user.get('role'),
      actif: user.get('actif'),
    }
  };
});

Parse.Cloud.define('listerUsers', async () => {
  const query = new Parse.Query(Parse.User);

  query.descending('createdAt');

  const users = await query.find({ useMasterKey: true });

  return {
    success: true,
    data: users.map(u => ({
      _id: u.id,
      name: u.get('name'),
      email: u.get('email'),
      address: u.get('address'),
      role: u.get('role'),
      actif: u.get('actif'),
      createdAt: u.createdAt,
    }))
  };
});

Parse.Cloud.define('modifierUser', async (request) => {
  const { id, name, address, role, password } = request.params;

  const query = new Parse.Query(Parse.User);
  const user = await query.get(id, { useMasterKey: true });

  if (role !== undefined) {
    const roleFinal = role.trim().toLowerCase();

    if (roleFinal === 'admin') {
      await verifierAdminUnique(id);
    }

    user.set('role', roleFinal);
  }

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
      actif: user.get('actif'),
    }
  };
});

Parse.Cloud.define('toggleUser', async (request) => {
  const { id } = request.params;

  const query = new Parse.Query(Parse.User);
  const user = await query.get(id, { useMasterKey: true });

  const actifActuel = user.get('actif') || false;

  user.set('actif', !actifActuel);

  await user.save(null, { useMasterKey: true });

  return {
    success: true,
    data: {
      _id: user.id,
      name: user.get('name'),
      email: user.get('email'),
      address: user.get('address'),
      role: user.get('role'),
      actif: user.get('actif'),
    }
  };
});
