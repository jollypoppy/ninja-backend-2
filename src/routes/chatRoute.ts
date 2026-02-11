import { Router } from 'express';

import { getOrCreateNewChat } from '../controllers/chatController';

const chatRouter = Router();

chatRouter.post('/get-or-create', getOrCreateNewChat);

export default chatRouter;
