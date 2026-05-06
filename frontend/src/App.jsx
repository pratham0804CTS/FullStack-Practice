import {Routes , Route} from 'react-router-dom';
import EmployeeList from './Features/Employee/pages/EmployeeList';
import AddEmployee from './Features/Employee/pages/AddEmployee';
import EmployeeDetails from './Features/Employee/pages/EmployeeDetails';
import EditEmployee from './Features/Employee/pages/EditEmployee';
// index.html
//    ↓
// main.jsx
//    ↓
// BrowserRouter
//    ↓
// App.jsx
//    ↓
// Routes → Pages
function App(){

  return (
    <div>
        <Routes>
          <Route path='/' element={<EmployeeList/>}></Route>
          <Route path='/employees/add' element={<AddEmployee/>}></Route>
          <Route path='/employees/details/:id' element={<EmployeeDetails/>}></Route>
          <Route path="/employees/edit/:id" element={<EditEmployee/>}></Route>
        </Routes>
    </div>
  )
}

export default App;

// // 6️⃣ IMPORTANT RULES (SAVE THESE)
// ✅ Path params → required & identify resource
// ✅ Query params → optional behavior
// ✅ Navigation state → temporary UI info
// ❌ Never put sensitive data in URL


// React Router supports multiple parameters using dynamic path segments and query parameters. Path parameters are used to identify resources, while query parameters are used for optional configuration like filters or view modes. Navigation state can be used for transient UI data that should not persist in the URL.
