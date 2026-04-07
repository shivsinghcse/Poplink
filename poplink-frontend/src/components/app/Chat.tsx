import Avatar from "../shared/Avatar"
import Button from "../shared/Button"
import Input from "../shared/Input"

const Chat = () => {
  return (
    <div>
         <div className="h-160 overflow-auto space-y-4 mt-6 flex flex-col">
            {
                Array(20).fill(0).map((item, index) => {
                    return (
                        <div key={index} className="space-y-6">
                            <div className="flex justify-start items-start gap-4">
                                <Avatar image="/images/avatar.avif" size='md'/>
                                <div  className="bg-gray-200 py-2 px-5 rounded-lg relative max-w-[50%]">
                                    <label>
                                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam eos neque voluptate error? Consequuntur facilis distinctio voluptatem iure officiis, autem voluptatibus iste optio, illum, amet molestias deserunt perspiciatis. A, soluta.
                                    </label>
                                    <i className="ri-check-double-line absolute bottom-1 right-3"></i>
                                    <i className="ri-arrow-left-s-fill absolute top-0 -left-4.5 text-3xl text-gray-200"></i>
                                </div>
                            </div>

                            <div className="flex items-end justify-end gap-4">
                                
                                <div  className="bg-gray-200 py-2 px-5 rounded-lg  relative max-w-[50%] right-0">
                                    <label>
                                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam eos neque voluptate error? Consequuntur facilis distinctio voluptatem iure officiis, autem voluptatibus iste optio, illum, amet molestias deserunt perspiciatis. A, soluta.
                                    </label>
                                    <i className="ri-check-double-line absolute bottom-1 right-3"></i>
                                    <i className="ri-arrow-right-s-fill absolute bottom-0 -right-4.5 text-3xl text-gray-200 "></i>
                                    
                                </div>
                                <Avatar image="/images/avatar.avif" size='md'/>
                            </div>
                        </div>
                    )
                })
            }    
        </div>
        <div className="p-3 mt-4">
            <div className="flex items-center gap-4">
                <form className="flex gap-4 flex-1">
                    <Input name="message" placeholder="Type your message here"/>
                    <Button type="primary" icon="send-plane-fill">Send</Button>
                </form>
                <button className="w-12 h-12 bg-gray-100 hover:bg-slate-200 hover:text-black rounded-full">
                    <i className="ri-attachment-2"></i>
                </button>
            </div>
        </div>
    </div>
  )
}

export default Chat