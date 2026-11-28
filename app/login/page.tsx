export default function Login() {
    return (
        <main>
            <h1>Log In To Your Account Here</h1>
            <form>
                <label htmlFor="accountName">Account Name:</label>
                <input type="accountName" id="accountName" name="accountName" placeholder="Enter Account Name Here"></input>

                <label htmlFor="accountPass">Account Password:</label>
                <input type="accountName" id="accountPass" name="accountPass" placeholder="Enter Account Password Here"></input>
            
                <button type="submit">Log In</button>
            </form>
        </main>
    )
}