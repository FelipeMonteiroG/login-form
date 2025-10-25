import './Login.css';

const Login = () => {
    return (
        <div id="login-container">
            <div id="left-container">
                <h1>Sign In To Developer</h1>
                <div id="social-icons">
                    <a href="#" className='icon'><i className="fab fa-facebook-f" /></a>
                    <a href="#" className='icon'><i className="fab fa-google" /></a>
                    <a href="#" className='icon'><i className="fab fa-linkedin" /></a>
                </div>
                <p>or use your email account:</p>
                <form id="form-login">
                    <div className='input-group'>
                        <div className='icon'><i className="far fa-envelope" /></div>
                        <input type="text" id="username" name="username" placeholder='Name' required />
                    </div>
                    <div className='input-group'>
                        <div className='icon'><i className="fas fa-lock" /></div>
                        <input type="password" id="password" name="password" placeholder='Password' required />
                    </div>
                    <span>
                        <a href="#">Forgot your password?</a>
                        <button id="login-button" type="submit">Sign In</button>
                    </span>
                </form>
            </div>
            <div id="right-container">
                <h1>Hello, Friend!</h1>
                <p>Enter your personal details and start your journey with us.</p>
                <button id="register-button">Sign Up</button>
            </div>
        </div>
    )
};

export default Login;