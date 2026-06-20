import User from "./User";
import UserSession from "./UserSession";

export default class UserSessionAdaptor {
    
    public getLoggedInUser(): User | undefined {
        return UserSession.getLoggedUser();
    }
}