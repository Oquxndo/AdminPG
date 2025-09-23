import './App.css';
import PageRegistro from './components/PageRegistro';
import { Routes, Route } from 'react-router-dom';
import Index from './components/Index';
import PageResidente from './components/PageResidente';
import PageLogin from './components/PageLogin';
import PageAdmin from './components/PageAdmin';
import PageActualizarInfo from './components/PageActualizarInfo';
import PageMora from './components/PageMora';


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={
          <>
            <Index />
          </>
        } />

        <Route path='/registro' element={
          <>
            <PageRegistro />
          </>
        } />

        <Route path='/login' element={
          <>
            <PageLogin />
          </>
        } />

        <Route path='/admin' element={
          <>
            <PageAdmin />
          </>
        } />

        <Route path='/actualizar' element={
          <>
            <PageActualizarInfo />
          </>
        } />

        <Route path='/mora' element={
          <>
            <PageMora />
          </>
        } />

        <Route path='/residente' element={
          <>
            <PageResidente />
          </>
        } />

      </Routes>

    </>


  )
}

export default App
