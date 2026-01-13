import { useState,useEffect } from 'react'
import Login from './components/Login'
import Header from './components/Header'
import { Outlet } from 'react-router-dom';
import BootomTab from './components/Bottomtab';
import MenueItemsProvider from './store/ContextProvider';
import Footer from './components/Footer';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login state from localStorage
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData)); // Save user
    setIsLoggedIn(true);
  };

  return (
    <MenueItemsProvider>
            {isLoggedIn ? (
              <div>
            <Header ></Header>
            <div className='outlet'>
            <Outlet ></Outlet>
            </div>
            
            <Footer></Footer>
            <div className='bottomdiv'>
            <BootomTab></BootomTab>
            </div>
            </div>
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}

    </MenueItemsProvider>
  )
}

export default App
