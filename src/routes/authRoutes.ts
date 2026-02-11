import { Router } from 'express';
//IMPOTTING CONTROLLERS
import { login, register } from '../controllers/authController';

const authRouter = Router();

authRouter.post('/user-register', register);
authRouter.post('/user-login', login);

export default authRouter;
