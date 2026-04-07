import Button from "../shared/Button"
import Card from "../shared/Card"

const Audio = () => {
    return (
        <div className="space-y-8 mt-6">
            <div className="grid grid-cols-2 gap-4">
                <Card
                    footer={
                        <h1 className="text-center">Ravindra Pratap Singh</h1>
                    }
                >
                    <div className="flex flex-col items-center">
                        <img 
                            src="/images/avatar.avif"
                            alt="user-oicture" 
                            className="w-40 h-40 rounded-full object-cover border"
                        />
                    </div>
                </Card>
                <Card
                    footer={
                        <h1 className="text-center">Shiv Singh</h1>
                    }
                >
                    <div className="flex flex-col items-center">
                        <img 
                            src="/images/avatar.avif"
                            alt="user-oicture" 
                            className="w-40 h-40 rounded-full object-cover border"
                        />
                    </div>
                </Card>
            </div>

            <div className="flex justify-between">
                <div className="space-x-4">
                    <button className="bg-amber-500 text-white w-12 h-12 rounded-full hover:bg-amber-400 hover:text-white hover:cursor-pointer">
                        <i className="ri-mic-line text-lg"></i>
                    </button>
                </div>
                <Button type="danger">
                    End
                </Button>
            </div>
        </div>
    )
}

export default Audio