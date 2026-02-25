import React from 'react'

function Buttons(props, className,children) {
  return (
    <button
      className={`flex items-center gap-1.25 text-[18px] text-white font-medium bg-[#4CAF4F] px-2.5 py-3 duration-200 hover:bg-transparent hover:text-[#4CAF4F] rounded-2xl border-2 border-solid border-[#4CAF4F] ${props.className}`}
    >
      {props.btntxt} {props.children}
    </button>
  )
}

export default Buttons