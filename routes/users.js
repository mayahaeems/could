import express from "express";
import multer from "multer";
import User from "../models/User.js";

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* CREATE user */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      image: req.file?.filename
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* READ all users */
router.get("/", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

/* READ single user */
router.get("/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);
  user ? res.json(user) : res.sendStatus(404);
});

/* UPDATE user */
router.put("/:id", upload.single("image"), async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.sendStatus(404);

  await user.update({
    name: req.body.name,
    email: req.body.email,
    image: req.file ? req.file.filename : user.image
  });

  res.json(user);
});

/* DELETE user */
router.delete("/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.sendStatus(404);

  await user.destroy();
  res.sendStatus(204);
});

export default router;
