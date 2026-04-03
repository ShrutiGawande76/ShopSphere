import { Request, Response } from "express";
import * as profileService from "../services/profileService";
import fs from "fs";
import path from "path";

export const createProfile = async (req: Request, res: Response) => {

  try {

    const {
      firstName,
      lastName,
      mobile,
      pincode,
      address,
      city,
      state,
      profileImage
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !mobile ||
      !pincode ||
      !address ||
      !city ||
      !state
    ) {

      return res.status(400).json({
        message: "All fields are mandatory"
      });

    }

    const profile = await profileService.createProfile(req.body);

    res.status(201).json({
      message: "Profile created successfully",
      profile
    });

  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: "Error creating profile"
    });

  }

};



// Get Profile
export const getProfile = async (req: Request, res: Response) => {

  try {

    const id = Number(req.params.id);

    const profile = await profileService.getProfile(id);

    if (!profile) {

      return res.status(404).json({
        message: "Profile not found"
      });

    }

    res.status(200).json(profile);

  } catch (error) {

    res.status(500).json({
      message: "Error fetching profile"
    });

  }

};


// Update Profile

export const updateProfile = async (req: Request, res: Response) => {

  try {

    const id = Number(req.params.id);

    const profile = await profileService.updateProfile(id, req.body);

    res.status(200).json({
      message: "Profile updated successfully",
      profile
    });

  } catch (error) {

    res.status(500).json({
      message: "Error updating profile"
    });

  }

};



// Upload Profile Image

export const uploadProfileImage = async (req: Request, res: Response) => {

  try {

    if (!req.file) {

      return res.status(400).json({
        message: "No file uploaded"
      });

    }

    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    res.status(200).json({
      message: "Image uploaded successfully",
      imageUrl
    });

  } catch (error) {

    res.status(500).json({
      message: "Error uploading image"
    });

  }

};



// Delete Profile Image

export const deleteProfileImage = async (req: Request, res: Response) => {
  try {

    const imageName = req.params.imageName as string;

    if (!imageName) {
      return res.status(400).json({
        message: "Image name is required"
      });
    }

    const imagePath = path.join("uploads", imageName);

    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    res.status(200).json({
      message: "Image deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error deleting image"
    });

  }
};