
import { RiBlazeFill } from "react-icons/ri";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { IoMdContact } from "react-icons/io";
import { useState, useEffect } from "react";
const OnSign = ({setLoginShow}) => {
  const API_BASE_URL= import.meta.env.VITE_API_BASE_URL;
  const [email_address, setEmail_address] = useState('');
  const [contact, setContact] = useState('');
  const [user_name, setUser_name] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Inline error messages
  const [emailError, setEmailError] = useState('');
  const [contactError, setContactError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const usernameRegex = /^[a-zA-Z\s]+$/;
  const contactRegex = /^03\d{9}$/;

  // Validation flags
  const isFormValid = (
    emailRegex.test(email_address) &&
    usernameRegex.test(user_name) &&
    contactRegex.test(contact) &&
    password.length >= 6
  );

  // Validate fields on change
  useEffect(() => {
    if (email_address && !emailRegex.test(email_address)) {
      setEmailError("Enter a valid Email address (e.g., ali123@gmail.com)");
    } else {
      setEmailError('');
    }

    if (user_name && !usernameRegex.test(user_name)) {
      setUsernameError("Username must contain only letters and spaces.");
    } else {
      setUsernameError('');
    }

    if (contact && !contactRegex.test(contact)) {
      setContactError("Your Number must be 11 digits.");
    } else {
      setContactError('');
    }

    if (password && password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
    } else {
      setPasswordError('');
    }
  }, [email_address, user_name, contact, password]);

  const handleSignup = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email_address, user_name, contact, password })
      });

      const data = await res.json();
      alert(data.message);
    } catch (err) {
      alert("Signup failed. Please try again.");
    } finally {
      setLoading(false);
      setLoginShow(true);
    }
  };

  return (
    <>
      <div className="signup">
        <div className="saath">
          <h1 className="welcomedesign"><RiBlazeFill /></h1>
          <h1 className="welcomeback">Signup Now!</h1>
        </div>

        {/* Email */}
        <h5 className="place fs-6">Email Address</h5>
        <div className="iconuse">
          <div className="iconusestyle"><MdEmail /></div>
          <input
            className="input"
            type="text"
            value={email_address}
            onChange={(e) => setEmail_address(e.target.value)}
          />
        </div>
        {emailError && <small className="text-danger">{emailError}</small>}

        {/* Contact */}
        <h5 className="place fs-6">Contact No</h5>
        <div className="iconuse">
          <div className="iconusestyle"><IoMdContact /></div>
          <input
            className="input"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>
        {contactError && <small className="text-danger">{contactError}</small>}
               {/* Username */}
               <h5 className="place fs-6">Username</h5>
        <div className="iconuse">
          <div className="iconusestyle"><FaUser /></div>
          <input
            className="input"
            type="text"
            value={user_name}
            onChange={(e) => setUser_name(e.target.value)}
          />
        </div>
        {usernameError && <small className="text-danger">{usernameError}</small>}
        {/* Password */}
        <h5 className="place fs-6">Password</h5>
        <div className="iconuse">
          <div className="iconusestyle"><RiLockPasswordFill /></div>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {passwordError && <small className="text-danger">{passwordError}</small>}

        {/* Button */}
        <button
          type="button"
          className="mybtn"
          onClick={handleSignup}
          disabled={!isFormValid || loading}
        >
          Signup
          {loading && (
            <span
              className="spinner-border spinner-border-sm"
              aria-hidden="true"
              style={{ marginLeft: '10px' }}
            ></span>
          )}
        </button>
      </div>
    </>
  );
};

export default OnSign;
