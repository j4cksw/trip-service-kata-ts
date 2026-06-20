import Trip from "../trip/Trip";

export default class User {

    isFriendWith(loggedUser: User): boolean {
        return this.getFriends().some(friend => 
            loggedUser.isSamePersonWith(friend));
    }

    isSamePersonWith(friend: User): boolean {
        return friend === this;
    }

    private trips: Trip[] = [];
    private friends: User[] = [];

    public getFriends(): User[] {
        return this.friends;
    }

    public addFriend(user: User): void {
        this.friends.push(user);
    }

    public addTrip(trip: Trip): void {
        this.trips.push(trip);
    }

    public getTrips(): Trip[] {
        return this.trips;
    }
}
