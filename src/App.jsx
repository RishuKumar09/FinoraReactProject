import { SignedOut, SignedIn, SignIn, UserButton, useUser } from "@clerk/clerk-react";
import { getDailyPerformance } from "./services/alphaVantageService";
import { useEffect } from "react";
import StockList from "./components/StockList";
import './App.css';

function App() {

  //const promiseData = getDailyPerformance("IBM");


  //  console.log(promiseData);
  //  console.log(promiseData["Meta Data"]);
  //  console.log(promiseData["Time Series (Daily)"]);


  // useEffect(()=>{

  //   promiseData.then(data=> console.log(data))

  // },[promiseData]);

  const { user } = useUser();


  return (
    <div className="app-container">
      <header>
        <h1>Finora.io</h1>
        <h3>Track your favorite Stocks</h3>
      </header>
        <SignedOut>
          <div>
            <p>Login to manage your Stocks.</p>
          <SignIn></SignIn>
          </div>
          
        </SignedOut>
        <SignedIn>
          {
            user ? (
              <>
              <div className="user-header">
              <UserButton></UserButton>
            <p>Hello, {user.firstName || user.username || "User"}! ✋️</p>
              </div>
               
                <StockList userId={user.id}></StockList>

              </>
            ) :
              (
                <p>Loading User...</p>
              )
          }

        </SignedIn>
     
    </div>

  )
}

export default App
