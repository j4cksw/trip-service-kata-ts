import CollaboratorCallException from "../src/exception/CollaboratorCallException";
import UserNotLoggedInException from "../src/exception/UserNotLoggedInException";
import Trip from "../src/trip/Trip";
import TripDAOAdaptor from "../src/trip/TripDAOAdaptor";
import TripService from "../src/trip/TripService";
import User from "../src/user/User";
import UserSessionAdaptor from "../src/user/UserSessionAdaptor";

describe("TripServiceShould", () => {

    const NOT_FRIEND = new User();

    const LOGGED_IN_USER = new User();
    const NOT_LOGGED_IN_USER = undefined;

    it('Should throw an error if the user is not logged in', ()=>{
        const tripService =new TripService();

        expect(() => {
            tripService.getTripsByUser(new User());
        }).toThrow(CollaboratorCallException);
    });

    it('Return empty list when logged in user is not a friend', ()=>{ 
        const tripService = new TripService(
            new TestableUserSessionAdaptor(LOGGED_IN_USER),
            new TestableTripDAOAdaptor()
        );

        expect(tripService.getTripsByUser(NOT_FRIEND)).toEqual([]);
    });

    it('Throw UserNotLoggedInException when user not logged in', ()=>{
        const tripService = new TripService(
            new TestableUserSessionAdaptor(NOT_LOGGED_IN_USER),
            new TestableTripDAOAdaptor()
        );

        expect(() => {
            tripService.getTripsByUser(NOT_FRIEND);
        }).toThrow(UserNotLoggedInException);
    });

    it('Target user is a frind of logged in user, return trips', ()=>{
        const tripService = new TripService(
            new TestableUserSessionAdaptor(LOGGED_IN_USER),
            new TestableTripDAOAdaptor()
        );

        const FRIEND = new User();
        FRIEND.addFriend(LOGGED_IN_USER);

        tripService.getTripsByUser(FRIEND);
    });

    class TestableTripDAOAdaptor extends TripDAOAdaptor {
        public findTripsByUser(user: User): Trip[] {
            return [];
        }
    }

    class TestableUserSessionAdaptor extends UserSessionAdaptor {
        user: User | undefined;

        constructor(user?: User ){
            super();
            this.user = user;
        }
        
        public getLoggedInUser(): User | undefined {
            return this.user;
        }
    }
});


