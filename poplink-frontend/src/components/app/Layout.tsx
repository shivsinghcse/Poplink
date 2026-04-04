import Avatar from "../shared/Avatar"

const Layout = () => {
  return (
    <div className="flex bg-slate-200 min-h-screen">
      {/* Left Sidebar */}
      <aside className="w-88 p-8 bg-white h-screen sticky top-0" >
        <div className="bg-[linear-gradient(to_top,#1e3c72_0%,#1e3c72_1%,#2a5298_100%)] h-full rounded-2xl p-4">
          <Avatar
            title="Ashutosh Singh"
            subTitle="Software Engineer"
            image="/images/avatar.avif"
            titleColor="red"
            subTitleColor="yellow"
          />
        </div>
      </aside>

      {/* Main Content - Grows to fill space */}
      <section className="flex-1 rounded-2xl m-4">

      </section>

      {/* Right Sidebar */}
      <aside className="w-70 p-8 bg-white h-screen sticky top-0">
      </aside>
    </div>

  )
}

export default Layout