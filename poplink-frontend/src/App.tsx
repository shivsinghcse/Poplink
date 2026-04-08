import 'remixicon/fonts/remixicon.css'
import 'animate.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Signup from './components/Signup'
import Login from './components/Login'
import Layout from './components/app/Layout'
import Post from './components/app/Post'
import Dashboard from './components/app/Dashboard'
import Friends from './components/app/Friends'
import Video from './components/app/Video';
import Audio from './components/app/Audio'
import Chat from './components/app/Chat';
import NotFound from './components/NotFound';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/signup' element={<Signup />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/app' element={<Layout/>}>
            <Route path='dashboard' element={<Dashboard />}/>
            <Route path='my-posts' element={<Post />}/>
            <Route path='friends' element={<Friends />}/>
            <Route path='chat' element={<Chat />}/>
            <Route path='audio-chat' element={<Audio />}/>
            <Route path='video-chat' element={<Video />}/>
          </Route>
          <Route path='*' element={<NotFound />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App