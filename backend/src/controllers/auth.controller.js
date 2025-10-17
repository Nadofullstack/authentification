const { User } = require("../models/user.model.js");
const { hashValue, verifyHash } = require("../utils/hash.js");
const {
  createAccessToken,
  createRefreshToken,
  timeToMs, decodeToken,
  renewRefreshToken,
} = require("../services/token.service.js");
const config= require("../config/index.js");


/**
 * Inscrire un nouvel utilisateur
 * @param {*} req requête
 * @param {*} res réponse
 */
const register = async (req, res) => {
  // Récupérer les données du formulaire
  console.log({ body: req.body });

  const { email, username, password } = await req.body;

  // Vérifier que tous les champs sont remplis  
  if (!email || !username || !password) {
    return res
      .status(400)
      .json({ message: "Veuillez remplir tous les champs" });
  }

  // Vérifier que l'email n'est pas déjà utilisé
  const exist = await User.findOne({ email: email });
  if (exist) {
    return res.status(400).json({ message: "Cet email est déjà utilisé" });
  }

  // Hasher le mot de passe
  const hashedPassword = await hashValue(password);

  // Créer le nouvel utilisateur
  const newUser = await User.create({
    name: username,
    email: email,
    password: hashedPassword, // stocker le mot de passe hashé
  });

  res.status(201).json({
    message: "Utilisateur créé avec succès",
    user: { id: newUser._id, email: newUser.email },
  });
};

/**
 * Connexion d'un utilisateur
 * @param {Object} req requête
 * @param {Object} res réponse
 */
const login = async (req, res) => {
  // Récupérer les données du formulaire
  const { email, password } = req.body;

  // Vérifier que tous les champs sont remplis
  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Veuillez remplir tous les champs" });
  }

  // Vérifier que l'utilisateur existe
  const user = await User.findOne({ email: email });

  // Si l'utilisateur n'existe pas
  if (!user) {
    // responder avec un message d'erreur
    return res.status(400).json({ message: "Email ou mot de passe incorrect" });
  }

  // Vérifier que le mot de passe est correct
  const isPasswordValid = await verifyHash(user.password, password);

  if (!isPasswordValid) {
    return res.status(400).json({ message: "Email ou mot de passe incorrect" });
  }

  const accessToken = await createAccessToken({ userId: user._id, role: user.role });
  const refreshToken = await createRefreshToken(
    user._id.toString(),
    req.get("User-Agent")
  );

  //
  res.cookie(
    "refreshToken",
    JSON.stringify({ jti: refreshToken.jti, token: refreshToken.token }),
    {
      httpOnly: true,
      maxAge: timeToMs(config.refreshTokenExp),
    }
  );
  res.json({ user: {id: user._id, email: user.email, name: user.name, role: user.role}, accessToken, success:true });
};

/**
 * Déconnexion d'un utilisateur
 * @param {*} req requête
 * @param {*} res réponse
 */
const logout = (req, res) => {
  console.log("Deconnexion");
};

const userInfo = async (req, res) => {
  const token = req.header.authorization.split('')[1]

  const user = decodeToken(token)
  const userInfo = await User.findById(user.userId)
}

const refresh = async (req,res)=>{
  try {
    const coockieRefreshToken = req.cookies['refreshToken']
 
    if(!coockieRefreshToken)return res.status(401).json({message: 'Aucun refreshToken fournit'})
 
      const {jti, token}= JSON.parse(coockieRefreshToken)
      const newRT = await renewRefreshToken(jti, token)
      const user = await User.findById(newRT.user)
      const accessToken = await createAccessToken({ userId: user._id, role: user.role });
       
      res.cookie(
        "refreshToken",
        JSON.stringify({ jti: newRT.jti, token: newRT.token }),
        {
          httpOnly: true,
          maxAge: timeToMs(config.refreshTokenExp),
        }
      );
      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        maxAge: timeToMs(config.acessTokenExp),
      });
      res.json({ accessToken, success:true });
  } catch (error) {
   
  }
}
 
module.exports = { register, login, refresh,logout, userInfo };