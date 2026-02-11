//IMPORTING HELPER
import handleRequest from '../helpers/handleRequests';

//IMPORTING SERVICES
import { registerService, loginService } from '../services/authService';

export const register = handleRequest(registerService);
export const login = handleRequest(loginService);
