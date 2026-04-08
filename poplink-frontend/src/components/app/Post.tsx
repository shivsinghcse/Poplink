import Button from "../shared/Button"
import Card from "../shared/Card"
import Divider from "../shared/Divider"
import IconButon from "../shared/IconButton"


const Post = () => {
  return (
    <div className="space-y-8">
      {
        Array(20).fill(0).map((post, index) => {
          return (
            <Card 
              key={index}
            >
              <div className="space-y-4">
                <p className="text-black/80">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos iusto expedita quis repellat inventore, eveniet quia. Unde ab voluptatem rem cumque architecto, voluptates quaerat officia. Magni odit quis corrupti illo.
                </p>
                <div className="flex justify-between items-center">
                    <label className="text-sm font-normal">Jan, 2 2030 07:30 pm</label>
                    <div className="flex gap-2">
                      <IconButon type='info' icon="edit-line"/>
                      <IconButon type='danger' icon="delete-bin-4-line"/>
                    </div>
                </div> 
                <Divider/>
                <div className="space-x-4">
                  <Button icon="thumb-up-line" type="primary">12k</Button>
                  <Button icon="thumb-down-line" type="warning">5k</Button>
                  <Button icon="chat-ai" type="info">20k</Button>
                </div>
              </div>
            </Card>
          )
        })
      }
    </div>
  )
}

export default Post