import { Link } from "react-router-dom"
import Avatar from "../shared/Avatar"
import Card from "../shared/Card"

const Layout = () => {

  const menus = [
    {
      id: '#011',
      href: '/app',
      icon: 'ri-home-9-line',
      label: 'dashboard'
    },
    {
      id: '#012',
      href: '/post',
      icon: 'ri-chat-smile-3-line',
      label: 'my post'
    },
    {
      id: '#013',
      href: '/friends',
      icon: 'ri-group-line',
      label: 'friends'
    },
    
  ]

  return (
    <div className="flex bg-slate-200 min-h-screen">
      {/* Left Sidebar */}
      <aside className="w-88 p-8 bg-white h-screen sticky top-0" >
        <div className="bg-[linear-gradient(to_top,#1e3c72_0%,#1e3c72_1%,#2a5298_100%)] h-full rounded-2xl p-8 space-y-8">
          
          <Avatar
            title="Ashutosh Singh"
            subTitle={<label className="text-sm">Software Engineer</label>}
            image="/images/avatar.avif"
            titleColor="white"
            subTitleColor="#ddd"
          />
      
          <div>

            {
              menus.map(({href, icon, label, id}) => {
                return (
                  <Link key={id} to={href} className="flex items-center gap-2 text-gray-300 w-full py-3 px-4 hover:cursor-pointer rounded hover:text-white">
                    <i className={`${icon} text-xl`}></i>
                    <label className="font-medium hover:cursor-pointer capitalize">{label}</label>
                  </Link>
                )
              })
            }

            <button className="flex items-center gap-2 text-gray-300 w-full py-3 px-4 hover:cursor-pointer rounded hover:text-white">
              <i className="ri-logout-circle-r-line text-xl"></i>
              <label className="font-medium hover:cursor-pointer">Logout</label>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content - Grows to fill space */}
      <section className="flex-1 rounded-2xl m-4">

      </section>

      {/* Right Sidebar */}
      <aside className="w-100 py-8 px-1 bg-white h-full sticky top-0 overflow-auto">
        <Card 
          title="My Friends"
          divider
        >
          <div className="space-y-5">
            {
              Array(20).fill(0).map((friend, index) => {
                return (
                  <Avatar 
                    key={index}
                    image="/images/avatar.avif"
                    title='Ravindra Pratap Singh'
                    subTitleColor="#065c14"
                    size="md"
                    subTitle={
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-600"/>
                        <label className="text-xs text-gray-500 font-medium capitalize">online</label>
                      </div> 
                    }
                  />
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