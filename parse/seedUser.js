const Parse = require('parse/node');
require('dotenv').config();

Parse.initialize(process.env.APP_ID, null, process.env.MASTER_KEY);
Parse.serverURL = process.env.SERVER_URL;

async function creerAdmin() {
  const user = new Parse.User();
  user.set('username', 'admin@gmail.com');
  user.set('email',    'admin@gmail.com');
  user.set('password', 'admin');
  user.set('name',     'Administrateur');
  user.set('role',     'admin');
  user.set('address',  'Cotonou, Bénin');
  user.set('actif',    true);

  try {
    await user.signUp(null, { useMasterKey: true });
    console.log('Admin créé avec succès !');
    console.log('Email    : admin@gmail.com');
    console.log('Password : admin');
  } catch (error) {
    console.log('Erreur :', error.message);
  }
  process.exit(0);
}

creerAdmin();