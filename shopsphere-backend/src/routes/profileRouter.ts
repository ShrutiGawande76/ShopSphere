import express from "express";

import {
  createProfile,
  getProfile,
  updateProfile,
  uploadProfileImage,
  deleteProfileImage
} from "../controllers/profileController";

import { upload } from "../middleware/upload";

const router = express.Router();

router.post("/profile", createProfile);

router.get("/profile/:id", getProfile);

router.put("/profile/:id", updateProfile);

router.post(
  "/profile/upload",
  upload.single("image"),
  uploadProfileImage
);

router.delete(
  "/profile/image/:imageName",
  deleteProfileImage
);

export default router;
