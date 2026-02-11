import handleRequest from '../helpers/handleRequests';

import { createNewChatService } from '../services/chatService';

export const getOrCreateNewChat = handleRequest(createNewChatService);
