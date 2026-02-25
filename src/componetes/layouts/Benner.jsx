import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Images from '../Images'
import Buttons from '../Buttons'
import BennerImg from '/src/assets/bennerImg.png'
import { HiArrowNarrowRight } from "react-icons/hi";


function Benner() {
  return (
    <Container>
        <Flex className="flex-nowrap">
            <div className="w-[50%] items-center pl-12.5  ">
                <h1 className='text-[50px] pb-5 text-[#4D4D4D] font-bold capitalize'>Lessons and insights <span className='text-[#4CAF4F]'>from 8 years</span></h1>
                <p className='pb-5 text-[16px] text-[#363636] font-medium capitalize'>Where to grow your business as a photographer: site or social media?</p>
                <Buttons btntxt={"Register"}>
                    <HiArrowNarrowRight />
                </Buttons>

            </div>
            <div className="w-[50%] items-center ">
                <Images className={`w-120 text-center pt-10.5 pl-37.5`} imgsrc={BennerImg} />
            </div>
        </Flex>
    </Container>
  )
}
export default Benner