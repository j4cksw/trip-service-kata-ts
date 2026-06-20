import UserNotLoggedInException from "../exception/UserNotLoggedInException";
import User from "../user/User";
import UserSession from "../user/UserSession";
import UserSessionAdaptor from "../user/UserSessionAdaptor";
import Trip from "./Trip";
import TripDAO from "./TripDAO";
import TripDAOAdaptor from "./TripDAOAdaptor";

const NO_TRIP: Trip[] = [];

export default class TripService {

    constructor(
        private userSessionAdaptor: UserSessionAdaptor = new UserSessionAdaptor(),
        private tripDAOAdaptor: TripDAOAdaptor = new TripDAOAdaptor()

    ){
        this.userSessionAdaptor = userSessionAdaptor;
    }

    public getTripsByUser(targetUser: User): Trip[] {
        const loggedUser: User | undefined = this.userSessionAdaptor.getLoggedInUser();
        if (loggedUser == null) {
            throw new UserNotLoggedInException();
        }

        return targetUser.isFriendWith(loggedUser) ? 
                this.tripDAOAdaptor.findTripsByUser(targetUser) : 
                NO_TRIP;
    }
}
