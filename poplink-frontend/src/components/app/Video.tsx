import Button from "../shared/Button"

const Video = () => {
    return (
        <div className="space-y-8">
            <div className="bg-black w-full h-0 relative pb-[56.25%] rounded-xl">
                <video className="w-full h-full"></video>
                <button className="absolute bottom-3 left-2 bg-slate-100/10 text-slate-100/80 py-1 px-3 rounded-xl text-xs">Ravindra Pratap Singh</button>
                <button className="absolute bottom-4 right-4 bg-slate-100/10 text-slate-100/80 py-1 px-3 rounded-xl text-xs hover:cursor-pointer hover:bg-slate-100/30 transition delay-150 ease-in-out hover:scale-110 duration-300 active:scale-95">
                    <i className="ri-fullscreen-exit-line"></i>
                </button>
            </div>

            <div className="grid grid-cols-4 gap-6">
                <div className="bg-black w-full h-0 relative pb-[56.25%] rounded-xl">
                    <video className="w-full h-full"></video>
                    <button className="absolute bottom-3 left-2 bg-slate-100/10 text-slate-100/80 py-1 px-3 rounded-xl text-xs">Ravindra Pratap Singh</button>
                </div>

                <Button type="primary" icon="user-add-line">Add</Button>
            </div>

            <div className="flex justify-between">
                <div className="space-x-4">

                    <button className="bg-green-500 text-white w-12 h-12 rounded-full hover:bg-green-400 hover:text-white hover:cursor-pointer">
                        <i className="ri-video-on-ai-line text-lg"></i>
                    </button>

                    <button className="bg-amber-500 text-white w-12 h-12 rounded-full hover:bg-amber-400 hover:text-white hover:cursor-pointer">
                        <i className="ri-mic-line text-lg"></i>
                    </button>

                    <button className="bg-blue-500 text-white w-12 h-12 rounded-full hover:bg-blue-400 hover:text-white hover:cursor-pointer">
                        <i className="ri-tv-2-line text-lg"></i>
                    </button>
                </div>
                <Button type="danger">
                    End
                </Button>
            </div>
        </div>
    )
}

export default Video