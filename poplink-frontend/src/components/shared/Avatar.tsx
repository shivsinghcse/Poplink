import type { FC } from "react";

interface AvatarInterface {
    title?: string,
    subTitle?: string,
    image?: string,
    titleColor?: string,
    subTitleColor?: string
}

const Avatar: FC<AvatarInterface> = ({title, subTitle='subtitle missing', image, titleColor='#000000', subTitleColor='#f5f5f5'}) => {

    return (
        <div className="flex gap-4 items-center">
            {
                image &&
                <img 
                    src={image} alt="user-profile-picture"
                    className="w-20 h-20 rounded-full" 
                />
            }

            {
                title && subTitle &&
                <div>
                    <h1 className='text-lg font-medium leading-4' style={{color: titleColor}}>{title}</h1>

                    <label className='text-sm' style={{color: subTitleColor}}>{subTitle}</label>
                </div>
            }
            
        </div>
    )
}

export default Avatar;