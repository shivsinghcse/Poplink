import { Link, Outlet, useLocation } from "react-router-dom"
import Avatar from "../shared/Avatar"
import Card from "../shared/Card"
import { useState } from "react"
import Dashboard from "./Dashboard"

const Layout = () => {
  const [open, setOpen] = useState(true)
  const [isMessageOpen, setIsMessageOpen] = useState(false)
  const {pathname} = useLocation()

  const menus = [
    {
      id: '#011',
      href: '/app/dashboard',
      icon: 'ri-home-9-line',
      label: 'dashboard'
    },
    {
      id: '#012',
      href: '/app/my-posts',
      icon: 'ri-chat-smile-3-line',
      label: 'my post'
    },
    {
      id: '#013',
      href: '/app/friends',
      icon: 'ri-group-line',
      label: 'friends'
    },
    
  ]

  const getPathname = (path: string) => {
    return path.split('/').pop()?.split('-').join(' ')
  }

  return (
    <div className="flex bg-slate-200 min-h-screen">
      {/* Left Sidebar */}
      <aside className={`${open ? 'w-88 p-8' : 'w-40 px-4 py-8'}  bg-white h-screen sticky top-0 overflow-y-auto`} style={{transition: '0.3s'}}>
        <div className="bg-[linear-gradient(to_top,#1e3c72_0%,#1e3c72_1%,#2a5298_100%)] h-full rounded-2xl p-8 space-y-8 overflow-hidden ">
          
            {
              open ? 
              <div className="animate__animated animate__zoomIn">
                <Avatar
                  image="/images/avatar.avif"
                  title="Ashutosh Singh"
                  subTitle= {<label className="text-sm">Software Engineer</label>}
                  titleColor="white"
                  subTitleColor="#ddd"
                />
              </div>          
              :
              <Avatar 
                image="/images/avatar.avif"
                size="md"
              />
            }

      
          <div className="">
            {
              menus.map(({href, icon, label, id}) => {
                return (
                  <Link key={id} to={href} className={`flex items-center gap-2 ${open ? 'px-4 ' : 'justify-center'} text-gray-300 w-full py-3  hover:cursor-pointer rounded hover:text-white`}>
                    <i title={open ? "" : label.charAt(0).toLowerCase()+label.slice(1)} className={`${icon} ${open ? 'text-xl' : 'text-2xl'}`}></i>
                    {
                      open &&
                      <label className="font-medium hover:cursor-pointer capitalize">{label}</label>
                    }
                  </Link>
                )
              })
            }

            <button className={`flex items-center gap-2 text-gray-300 w-full py-3 ${open ? 'px-4' : 'justify-center'} hover:cursor-pointer rounded hover:text-white`}>
              <i title={open ? "" : "Logout"} className="ri-logout-circle-r-line text-xl"></i>
              {
                open &&
                <label className="font-medium hover:cursor-pointer">Logout</label>
              }
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content - Grows to fill space */}
      <section className="flex-1 rounded-2xl p-8">
        <Card 
          title={
            <div className="flex items-center gap-4">
              <button onClick={() => setOpen(!open)} className="bg-gray-100 w-10 h-10 rounded-full hover:bg-slate-200 ">
                {
                  open ? 
                  <i className="ri-arrow-left-line"></i>
                  :
                  <i className="ri-arrow-right-line"></i>
                }  
              </button>
              <h1>{getPathname(pathname)}</h1>
            </div>
          }
          divider
        >
          {
            pathname === '/app' ? <Dashboard /> : <Outlet />
          }
        </Card>
      </section>

      {/* Right Sidebar */}
      <aside className={`w-100 bg-white ${isMessageOpen ? 'h-full sticky top-0 overflow-y-autoauto' : 'h-16 fixed bottom-0 right-0 overflow-hidden rounded-lg'}` } style={{transition: '0.3s'}}>
        <Card 
          title={
            <div className="flex justify-between items-center">
              <h1>Suggested Friends</h1>
              <button 
                onClick={()=>setIsMessageOpen(!isMessageOpen)}
                className="hover:cursor-pointer">
                  {
                    isMessageOpen ?
                      <i className="ri-arrow-down-s-line text-2xl"></i>
                    :
                      <i className="ri-arrow-up-s-line text-2xl"></i>
                  }
              </button>
            </div>
          }
          divider
        >
          <div className="space-y-2">
            {
              Array(8).fill(0).map((friend, index) => {
                return (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-3 ">
                      <img src="/images/avatar.avif" alt="user-profile-image" className="w-15 h-15 rounded-full borde object-coverr"/>
                      <h1 className="text- text-black font-medium leading-4 capitalize">Ajeet Singh</h1>
                    </div>
                    <button className="bg-indigo-500 hover:bg-indigo-600 py-1.5 px-3 rounded-md mt-1.5 text-sm text-white font-medium">
                      <i className="ri-user-add-line mr-1"></i>
                      Add Friend
                    </button>
                  </div>
                )
              })
            }
          </div>
          
        </Card>

        <Card 
          title='My Friends'
          divider
        >
          <div className="space-y-5">
            {
              Array(20).fill(0).map((friend, index) => {
                return (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg flex justify-between items-center">
                    <Avatar 
                      image="/images/avatar.avif"
                      title='Ravindra Pratap Singh'
                      subTitleColor="#065c14"
                      size="md"
                      subTitle={
                          <small className={` ${index%2===0 ? 'text-green-500': 'text-zinc-500'} font-medium capitalize`}>{index%2===0 ? 'online': 'offline'}</small>
                      }
                    />

                    <div className="space-x-3">
                      <Link to='chat'>
                        <button className="text-blue-500 hover:text-blue-600 hover:cursor-pointer" title="Chat">
                          <i className="ri-chat-ai-line"></i>
                        </button>
                      </Link>
                      <Link to='audio-chat'>
                        <button className="text-green-500 hover:text-green-600 hover:cursor-pointer" title="Call">
                          <i className="ri-phone-line"></i>
                        </button>
                      </Link>
                      <Link to='video-chat'>
                        <button className="text-amber-500 hover:text-amber-600 hover:cursor-pointer" title="Video Call">
                          <i className="ri-video-on-ai-line"></i>
                        </button>
                      </Link>
                    </div>
                  </div>
                )
              })

            }
          </div>
            
        </Card>
      </aside>
    </div>

  )
}

export default Layout