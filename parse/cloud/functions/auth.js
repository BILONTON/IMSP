
const Parse = require("parse/node");
require("dotenv").config();

Parse.initialize(process.env.APP_ID, null, process.env.MASTER_KEY);
Parse.serverURL = process.env.SERVER_URL;

async function loginHandler(req, res) {
  const { email, password } = req.body;

  try {
    const user = await Parse.User.logIn(email, password);

    const userData = {
      id: user.id,
      name: user.get("name"),
      email: user.get("email"),
      role: user.get("role"),
      address: user.get("address"),
      actif: user.get("actif"),
    };

    if (!userData.actif) {
      await Parse.User.logOut();

      return res.json({
        success: false,
        error: "Compte désactivé.",
      });
    }

    return res.json({
      success: true,
      user: userData,
      token: user.getSessionToken(),
    });

  } catch (err) {
    console.error("Erreur connexion :", err);

    return res.status(401).json({
      success: false,
      error: "Email ou mot de passe incorrect.",
    });
  }
}

async function verifySession(req, res) {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Session inexistante.",
      });
    }

    const query = new Parse.Query(Parse.Session);
    query.equalTo("sessionToken", token);
    query.include("user");

    const session = await query.first({
      useMasterKey: true,
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        error: "Session expirée ou invalide.",
      });
    }

    const parseUser = session.get("user");

    if (!parseUser) {
      return res.status(401).json({
        success: false,
        error: "Utilisateur introuvable.",
      });
    }

    const user = await parseUser.fetch({
      useMasterKey: true,
    });

    if (!user.get("actif")) {
      return res.status(401).json({
        success: false,
        error: "Compte désactivé.",
      });
    }

    return res.json({
      success: true,
      user: {
        id: user.id,
        name: user.get("name"),
        email: user.get("email"),
        role: user.get("role"),
        address: user.get("address"),
        actif: user.get("actif"),
      },
    });

  } catch (error) {
    console.error("Erreur vérification session :", error);

    return res.status(401).json({
      success: false,
      error: "Session invalide.",
    });
  }
}

module.exports = {
  loginHandler,
  verifySession,
};
