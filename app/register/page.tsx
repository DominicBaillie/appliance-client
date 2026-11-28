export default function Register() {
    return (
        <main>
            <h1>Register Your Account Here</h1>
            <form>
                <label htmlFor="accountNameReg">Account Name:</label>
                <input type="accountNameReg" id="accountNameReg" name="accountNameReg" placeholder="Enter Account Name Here"></input>

                <label htmlFor="accountBio">Account Name:</label>
                <input type="accountBio" id="accountBio" name="accountBio" placeholder="Enter Account Bio Here"></input>

                <label htmlFor="accountPass">Account Password:</label>
                <input type="accountNameReg" id="accountPassReg" name="accountPassReg" placeholder="Enter Account Password Here"></input>
            
                <button type="submit">Register Here</button>
            </form>
        </main>
    )
}