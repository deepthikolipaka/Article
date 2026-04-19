export default function Signup() {
    return (
    <div className="w-dvw h-dvh flex justify-center items-center">
        <form action="" className="bg-white w-1/2 min-h-fit h-70 p-2 rounded-md">
            <div className="flex flex-col" >
                <label htmlFor="user_name">Name</label>
                <input className="outline rounded -md p-1"type="text"name="user_name"id="user_name"/>
            </div>
            <div className="flex flex-col">
                <label htmlFor="user_email">Email</label>
                <input className="outline rounded -md p-1"type="email"name="user_email"id="user_email"/>
            </div>
            <div className="flex flex-col">
                <label htmlFor="user_password">Password</label>
                <input className="outline rounded -md p-1"type="password"name="user_password"id="user_password"/>
            </div>
        </form>
    </div>
    )
}