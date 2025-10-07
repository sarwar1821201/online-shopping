import React from 'react'

const Title = ({title1, title2, titleStyles, title1Styles, paraStyles, para}) => {
  return (
    <div className={`${titleStyles}  `}>
        <h3 className={`${title1Styles} text-[24px] md:text-[28px] font-bold  capitalize`}>{title1}  
            <span className='text-2xl pl-2 '>{title2}</span>
        </h3>
        
        <p className={`${paraStyles} max-w-md`}>
            {para ? para : "Explore our collection of stylish clothing and footwear made for comfort,quality and everyday confidence "}
        </p>
    </div>
  )
}

export default Title