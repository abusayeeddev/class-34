import React from "react";
import Images from "./Images";
import Logoimg from "/src/assets/Logo.png";
import Buttons from "./Buttons";
import Flex from "./Flex";

function Heading() {
  return (
    <div className={`w-330 mx-auto  h-20 py-2.5`}>
      <Flex className={`justify-between`}>
        <div className="w-[30%]">
          <Images imgsrc={Logoimg} />
        </div>
        <div className="">
            <ul className='flex gap-6 justify-center text-[18px]  '>
                <li><a href="#" className='font-medium relative duration-200 hover:text-[#4CAF4F] '>Home</a></li>
                <li><a href="#" className='font-medium relative duration-200 hover:text-[#4CAF4F] '>Service</a></li>
                <li><a href="#" className='font-medium relative duration-200 hover:text-[#4CAF4F] '>About Us</a></li>
                <li><a href="#" className='font-medium relative duration-200 hover:text-[#4CAF4F] '>Blog</a></li>
                <li><a href="#" className='font-medium relative duration-200 hover:text-[#4CAF4F] '>Contact Me</a></li>
            </ul>
        </div>
        <div className="w-[10%]">
          <Buttons btntxt={`click me`}></Buttons>
        </div>
      </Flex>
    </div>
  );
}

export default Heading;
