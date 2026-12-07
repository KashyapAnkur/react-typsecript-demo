// use type when building applications and interfaces when building libraries
type GreetProps = {
    name: string;
    messageCount?: number;
    isLoggedin: boolean;
};

export const Greet = ({ name, messageCount = 0, isLoggedin }: GreetProps ) => {
    return (
        <div>
            {isLoggedin ? "Online" : "Offline"}
            <h2>Welcome {name}! You have {messageCount} unread messages</h2>
        </div>
    )
}