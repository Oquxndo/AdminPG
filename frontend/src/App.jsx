import './App.css';
import PageRegistro from './components/PageRegistro';
import { Routes, Route } from 'react-router-dom';
<<<<<<< HEAD
import Index from './components/Index';
import PageResidente from './components/PageResidente';
import PageLogin from './components/PageLogin';
import PageAdmin from './components/PageAdmin';
import PageActualizarInfo from './components/PageActualizarInfo';
import PageMora from './components/PageMora';

=======
import  Index  from './components/Index';
import  PageLogin  from './components/PageLogin';
import PageResidente from './components/PageResidente';
import PageAdmin from './components/PageAdmin';
import PageMora from './components/PageMora';
import PageActualizarInfo from './components/PageActualizarInfo';
import PageEditarUsuario from './components/PageEditarUsuario';
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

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

<<<<<<< HEAD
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
=======
          <Route path='/residente' element={
            <>
              <PageResidente/>
            </>
          }/>

          <Route path='/admin' element={
            <>
              <PageAdmin/>
            </>
          }/>

          <Route path='/mora' element={
            <>
              <PageMora/>
            </>
          }/>

          <Route path='/actualizar' element={
            <>
              <PageActualizarInfo/>
            </>
          }/>

          <Route path='/editar-usuario' element={
            <>
              <PageEditarUsuario/>
            </>
          }/>

          <Route path='/residente' element={
            <>
              <PageResidente/>
            </>
          }/>

        </Routes>
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

    </>


  )
}

export default App
