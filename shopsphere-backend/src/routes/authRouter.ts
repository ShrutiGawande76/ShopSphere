import {Router} from 'express';
import { handleUserSignup } from '../controllers/signupController';
import { handleUserLogin } from '../controllers/loginController';

const router = Router();

router.post("/signup", handleUserSignup);

router.post("/login", handleUserLogin);

export default router;