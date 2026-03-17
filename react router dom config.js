// Step 1: install react router 
npm i react-router

// step 2: Go to the main.js and add this 

import { BrowserRouter } from "react-router";

<StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>

  // Stpe 3: Go to the app.js and import all home, about, login, etc

  import { Routes, Route } from "react-router";


  <Routes>
   <Route path="/" element={<RootLayout />}>
   <Route index element={<Home />} />
  <Route path="about" element={<About />} />
    <Route path="login" element={<Login />} />
    <Route path="register" element={<Register />} />
  </Route>

  </Routes>