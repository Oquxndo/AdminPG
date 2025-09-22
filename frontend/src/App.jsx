import './App.css';
import PageRegistro from './components/PageRegistro';
import { Routes, Route } from 'react-router-dom';
import Index from './components/Index';
import PageResidente from './components/PageResidente';
import PageLogin from './components/PageLogin';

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
