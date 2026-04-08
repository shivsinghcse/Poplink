
import Card from "../shared/Card"

const Friends = () => {
  return (
    <div className="grid grid-cols-5 md:grid-cols-3 gap-8">
      {
        Array(20).fill(0).map((friends, index) => {
          return (
            <Card key={index}>
              <div className="flex flex-col items-center justify-center gap-3">
                <img src="/images/avatar.avif" alt="user-profile-picture" />
                <h1 className="text-black/80 font-medium text-base text-center">Sharanya Singh</h1>
                <button className="bg-rose-500 hover:bg-rose-600 py-1.5 px-3 rounded-md mt-1.5 text-sm text-white font-medium">
                  <i className="ri-user-minus-line mr-1"></i>
                  Unfriend
                </button>
              </div>
            </Card>
          )
        })
      }
    </div>
  )
}

export default Friends