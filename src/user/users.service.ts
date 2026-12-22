import { Get, Injectable  } from "@nestjs/common";


@Injectable() 
export class UsersService{
    getUser() {
        return ["Rahul", "Nitin", "Mohit"]
    }
    


}