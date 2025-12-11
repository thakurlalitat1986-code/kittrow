import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import About from './pages/About';
import Support from './pages/Support';
import KycVerification from './pages/KycVerification';
import Business from './pages/Business';
import Whyus from './pages/Whyus';
import Buysell from './pages/Buysell';
import Sellbuy from './pages/Sellbuy';
import Dashboard from './components/Dashboard';
import PasswordChange from './pages/PasswordChange';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Exchange from './pages/Exchange';
import Faq from './pages/Faq'; 
import Status from './pages/Status';
import Howworks from './pages/Howworks';
import Disclosures from './pages/Disclosures';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Cookie from './pages/Cookie';
import Affiliate from './pages/Affiliate'; 
import ResetPassword from './pages/ResetPassword';
import Example from './pages/Example';
import Pairs from './pages/Pairs';
import SumsubVaifiction from './pages/SumsubVaifiction';
import Proof from './pages/Proof';
import Success from './pages/Success';









import UserList from './components/UserList';

const App = () => {
  const [auth, setAuth] = useState(null);
  const [role, setRole] = useState(null);
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isSignupOpen, setSignupOpen] = useState(false);
  const [isForgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');
    if (token) {
      setAuth(token);
      setRole(userRole);
    }
  }, []); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setAuth(null);
    setRole(null);
  };

  return (
    <Router basename='kittrow'>
      <Navbar 
        auth={auth} 
        setAuth={setAuth} 
        onLoginClick={() => setLoginOpen(true)} 
        onSignupClick={() => setSignupOpen(true)} 
        onLogoutClick={handleLogout} // Pass handleLogout to Navbar
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
        <Route path="/business" element={<Business />} />
        <Route path="/verification" element={<KycVerification />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/affiliate" element={<Affiliate />} />
        <Route path="/MICA-Regulations" element={<Disclosures />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cookie" element={<Cookie />} />  
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/status" element={<Status />} />
        <Route path="/itworks" element={<Howworks />} />  
        <Route path="/whyus" element={<Whyus />} />
        <Route path="/example" element={<Example />} /> 
        <Route path="/success" element={<Success />} />
        <Route path="/veryfy" element={<SumsubVaifiction />} />
        <Route path="/Buy" element={<Buysell />} />
        <Route path="/Sell" element={<Sellbuy />} />
        <Route path="/pair" element={<Pairs />} />
        <Route path="/pair/:cryptoSymbol/:cryptoAmount/:fiatSymbol/:amountType" element={<Pairs />} />
        <Route path="/login" element={<LoginModal setAuth={setAuth} setRole={setRole} />} />
        <Route path="/signup" element={<SignupModal setAuth={setAuth} setRole={setRole} />} />
        <Route path="/footerlogin" element={<LoginModal setAuth={setAuth} setRole={setRole} />} />
        <Route path="/footersignup" element={<SignupModal setAuth={setAuth} setRole={setRole} />} />
        <Route path="/forgot-password" element={<ForgotPasswordModal />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/exchange/:cryptoSymbol/:cryptoAmount/:fiatSymbol/:amountType/:transactionType" element={<Exchange />} />
        {/* <Route path="/exchange/:from/:amount/:to/:fromPrice/:toPrice" element={<Exchange />} /> */}
        <Route path="/proof" element={auth ? <Proof /> : <h2>Please log in to view this page</h2>} />

        <Route 
          path="/dashboard" 
          element={auth ? <Dashboard role={role} onLogoutClick={handleLogout} /> : <h2>Please log in to view this page</h2>} 
        />
        <Route path="/password-change" element={auth ? <PasswordChange /> : <h2>Please log in to view this page</h2>} />
        <Route 
          path="/user-list" 
          element={auth && role === 'admin' ? <UserList /> : <h2>You do not have permission to view this page</h2>} 
        />
      </Routes>
      
      <LoginModal 
        isOpen={isLoginOpen} 
        onRequestClose={() => setLoginOpen(false)} 
        onForgotPassword={() => { 
          setLoginOpen(false); 
          setForgotPasswordOpen(true); 
        }} 
        onSignupClick={() => { 
          setLoginOpen(false); 
          setSignupOpen(true); 
        }} 
        setAuth={setAuth} 
        setRole={setRole} 
      />
      <SignupModal 
        isOpen={isSignupOpen} 
        onRequestClose={() => setSignupOpen(false)} 
        onLoginClick={() => { 
          setSignupOpen(false); 
          setLoginOpen(true); 
        }} 
        setAuth={setAuth} 
        setRole={setRole} 
      />
      <ForgotPasswordModal 
        isOpen={isForgotPasswordOpen} 
        onRequestClose={() => setForgotPasswordOpen(false)} 
      />
       <Footer 
        onLoginClick={() => setLoginOpen(true)} 
        onSignupClick={() => setSignupOpen(true)} 
      />
      
      
    </Router>
  ); 
};

export default App;
