import { useEffect, useState } from "react";

function HeaderCard({ setSelect , select }) {
    function getName() {
        return (isDesktop ?
            <>
                <span className={isDesktop ? " text-preset-2 text-white" : " text-preset-4 text-white"} >Jeremy </span>
                <span className={isDesktop ? " text-preset-2 text-white" : " text-preset-4 text-white"} >Robson </span></>
            :
            <span className={isDesktop ? " text-preset-2 text-white" : " text-preset-4 text-white"} >Jeremy Robson</span>
        )
    }
    const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    useEffect(() => {
        window.addEventListener('resize', handleResize)
        return () => { window.removeEventListener('resize', handleResize) }
    }, [])
    return (
        <div className="header-card-container">
            <div className="profile-container">
                <img src="../../../public/image-jeremy.png" alt="" />
                <div>
                    <span className="text-preset-6 text-navy-200">Report for</span>
                    {getName()}
                </div>
            </div>
            <div className="group">
                <span onClick={() => {
                    setSelect('Daily')
                }} className={`text-preset-5-regular ${select === 'Daily'? 'text-white':'text-purple-500'}`}>Daily</span>
                <span onClick={() => {
                    setSelect('Weekly')
                }} className={`text-preset-5-regular ${select === 'Weekly'? 'text-white':'text-purple-500'}`}>Weekly</span>
                <span onClick={() => {
                    setSelect('Monthly')
                }} className={`text-preset-5-regular ${select === 'Monthly'? 'text-white':'text-purple-500'}`}>Monthly</span>
            </div>
            <div>

            </div>
        </div>
    )
}

export default HeaderCard;