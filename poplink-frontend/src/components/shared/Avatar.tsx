import type { FC, ReactNode } from "react";

interface AvatarInterface {
    title?: string | null | boolean
    subTitle?: ReactNode | null
    image?: string
    titleColor?: string
    subTitleColor?: string
    size?: 'lg' | 'md'
    key?: string | number
}

const Avatar: FC<AvatarInterface> = ({key=0, title, subTitle='subtitle missing', image, titleColor='#000000', subTitleColor='#ccc', size='lg'}) => {

    return (
        <div key={key} className="flex gap-4 items-center">
            {
                image &&
                <img 
                    src={image} alt="user-profile-picture"
                    className={`${size === 'lg' ? 'w-20 h-20' : 'w-16 h-16'} rounded-full`} 
                />
            }

            {
                title && subTitle &&
                <div>
                    <h1 className={` ${size === 'lg' ? 'text-lg' : 'text-sm'} font-medium leading-4 capitalize`} style={{color: titleColor}}>{title}</h1>

                    <div style={{color: subTitleColor}}>
                        {subTitle}
                    </div>
                </div>
            }
            
        </div>
    )
}

export default Avatar;