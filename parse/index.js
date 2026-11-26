require("dotenv").config();
const express = require("express");
const { ParseServer } = require("parse-server");
const Parse = require("parse/node");

const { loginHandler, verifySession } = require("./cloud/functions/auth");

const parseServer = new ParseServer({
  databaseURI: process.env.DATABASE_URI,
  appId: process.env.APP_ID,
  masterKey: process.env.MASTER_KEY,
  serverURL: process.env.SERVER_URL,
  cloud: "cloud/main.js",
  allowClientClassCreation: true,
});

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "X-Parse-Application-Id, X-Parse-Master-Key, X-Parse-Session-Token, Content-Type, Authorization",
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS, PATCH",
  );
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.use(express.json());

async function main() {
  try {
    await parseServer.start();

    Parse.initialize(process.env.APP_ID, null, process.env.MASTER_KEY);
    Parse.serverURL = process.env.SERVER_URL;

    app.use("/parse", parseServer.app);

    app.post("/api/auth/login", loginHandler);
    app.get("/api/auth/me", verifySession);

    app.get("/api/categorie", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("listerCategories", {}, { useMasterKey: true }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/api/fournisseur", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "listerFournisseurs",
            {},
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/api/produit", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("listerProduits", {}, { useMasterKey: true }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/api/order", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("listerOrders", {}, { useMasterKey: true }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/api/user", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("listerUsers", {}, { useMasterKey: true }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/api/dashboard/stats", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "getDashboardStats",
            {},
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/api/user/profile", async (req, res) => {
      try {
        const token = req.headers.authorization?.split(" ")[1];
        const sessionQuery = new Parse.Query(Parse.Session);
        sessionQuery.equalTo("sessionToken", token);
        const session = await sessionQuery.first({ useMasterKey: true });
        if (!session)
          return res
            .status(401)
            .json({ success: false, error: "Session invalide" });
        const userId = session.get("user").id;
        res.json(
          await Parse.Cloud.run(
            "obtenirProfil",
            { userId },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.put("/api/user/profile", async (req, res) => {
      try {
        const token = req.headers.authorization?.split(" ")[1];
        const sessionQuery = new Parse.Query(Parse.Session);
        sessionQuery.equalTo("sessionToken", token);
        const session = await sessionQuery.first({ useMasterKey: true });
        if (!session)
          return res
            .status(401)
            .json({ success: false, error: "Session invalide" });
        const userId = session.get("user").id;
        res.json(
          await Parse.Cloud.run(
            "mettreAJourProfil",
            { userId, ...req.body },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.post("/api/categorie/add", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("creerCategorie", req.body, {
            useMasterKey: true,
          }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.post("/api/fournisseur/add", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("creerFournisseur", req.body, {
            useMasterKey: true,
          }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.post("/api/produit/add", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("creerProduit", req.body, {
            useMasterKey: true,
          }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.post("/api/order/add", async (req, res) => {
      try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
          return res.status(401).json({
            success: false,
            error: "Token absent",
          });
        }

        const sessionQuery = new Parse.Query(Parse.Session);
        sessionQuery.equalTo("sessionToken", token);

        const session = await sessionQuery.first({
          useMasterKey: true,
        });

        if (!session) {
          return res.status(401).json({
            success: false,
            error: "Session introuvable",
          });
        }

        const result = await Parse.Cloud.run("creerOrder", req.body, {
          sessionToken: token,
        });

        return res.json(result);
      } catch (err) {
        console.error("Erreur commande :", err);

        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }
    });

    app.post("/api/user/add", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run("creerUser", req.body, { useMasterKey: true }),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.put("/api/categorie/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "modifierCategorie",
            { id: req.params.id, ...req.body },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.put("/api/fournisseur/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "modifierFournisseur",
            { id: req.params.id, ...req.body },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.put("/api/produit/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "modifierProduit",
            { id: req.params.id, ...req.body },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.put("/api/user/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "modifierUser",
            { id: req.params.id, ...req.body },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.delete("/api/categorie/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "supprimerCategorie",
            { id: req.params.id },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.delete("/api/fournisseur/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "supprimerFournisseur",
            { id: req.params.id },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.delete("/api/produit/:id", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "supprimerProduit",
            { id: req.params.id },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.patch("/api/user/:id/toggle", async (req, res) => {
      try {
        res.json(
          await Parse.Cloud.run(
            "toggleUser",
            { id: req.params.id },
            { useMasterKey: true },
          ),
        );
      } catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
    });

    app.get("/", (req, res) => res.send("IMS Parse Server fonctionne !"));

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server démarré sur le port  http://localhost:${PORT}`));
  } catch (error) {
    console.log("Erreur de server", error);
  }
}

main();
