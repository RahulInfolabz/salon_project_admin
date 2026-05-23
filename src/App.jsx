import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Users from './Pages/Users';
import Categories from './Pages/Categories';
import AddCategory from './Pages/AddCategory';
import Login from './Pages/Login';
import EditCategory from './Pages/EditCategory';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/dashboard' element={<Home />} />
          <Route path='/users' element={<Users />} />
          <Route path='/categories' element={<Categories />} />
          <Route path='/addcategory' element={<AddCategory />} />
          <Route path='/editcategory/:id' element={<EditCategory />} />
          <Route path='/' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
