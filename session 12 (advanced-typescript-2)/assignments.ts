/* ######################## Assignment - 1 ######################## */

// Create a type IsNumber<T>.
type IsNumber<T> = T extends number ? true : false

type Weight = IsNumber<number> 


// Create a type ExtractEmail<T> that extracts email type if present.
type ExtractEmail<T> = T extends {email: infer U} ? U : never

type User =  {
    id: number,
    email: string,
    age: number
};

let user: User = {
    id: 2,
    email: "jaidev@example.com",
    age: 15
}

const userEmail: ExtractEmail<User> = 'sample@example.com';



/* ######################## Assignment - 2 ######################## */

// Create FirstArgument<T> to extract first parameter type.

type FirstArgument<T extends (...args: any[]) => any> = T extends (
                                                        arg1: infer A,
                                                        ...args: any[]
                                                        ) => any ? A : never;


// Test it with a function that takes (id: string, active: boolean) .

function greetIfActive(id: number, active: boolean): void {
    console.log(active ? `Hello, actvie user #${id}! :)` : `:( ${id}`);
}
type FromFirstArgument = FirstArgument<typeof greetIfActive>;



/* ######################## Assignment - 3 ######################## */
// Create overloads for a function format that:
    // Accepts number → returns string
    // Accepts Date → returns string

function format(value: number): string
function format(time: Date): string 
function format(param: number | Date) {
    return String(param);
}



/* ######################## Assignment - 4 ######################## */

// Create abstract class Service<T> with abstract method execute() .
abstract class Service<T> {
    abstract execute(obj: T): void
}


// Extend it with UserService.
class UserService extends Service<User> {
    execute(user: User){
        console.log(`Hello #${user.id}, I am at your service.`);
    }
}



/* ######################## Assignment - 5 ######################## */
type AnotherUser = {
  id: number
  name: string
}


class UserRepository {
  constructor(public users: AnotherUser[]) {}

  findAll() {
    return this.users
  }
}

type UserRepositoryConstructor = new (users: AnotherUser[]) => UserRepository

const RepoClass: UserRepositoryConstructor = UserRepository

const repo = new RepoClass([{ id: 1, name: "Titan" }])


type FormatUserName = (user: AnotherUser) => string

const formatUserName: FormatUserName = (user) => user.name.toUpperCase()

console.log(formatUserName({ id: 1, name: "Titan" }))