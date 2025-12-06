import { useEffect, useState } from "react";

function Card({ title, data }) {
    const [isTab, setIsTab] = useState(window.innerWidth >= 768);
    useEffect(() => {
        const handleResize = () => { setIsTab(window.innerWidth >= 768) };
        window.addEventListener('resize', handleResize)
        return () => { window.removeEventListener('resize', handleResize) }
    }, [])
    const bgColor = {
        Work: '#FF8B64',
        Play: '#55C2E6',
        Study: '#FF5E7D',
        Exercise: '#4BCF82',
        Social: '#7335D2',
        'Self Care': '#F1C75B'
    }
    return (
        <div className="card-container " style={{ backgroundColor: `${bgColor[title]}` }}>
            <img src={`../../../public/icon-${title.toLowerCase().replace(' ', '-')}.svg`} alt="" />
            <div className="stats-container">
                <div className="labels-one">
                    <span className="text-preset-5-medium">{title}</span>
                    <img src="../../../public/icon-ellipsis.svg" alt="" />
                </div>
                <div className="labels-two">
                    <span className={isTab ? 'text-preset-1' : "text-preset-3"}>{data[0]}hrs</span>
                    <span className="text-preset-6 text-navy-200">Last Week - {data[1]}hrs</span>
                </div>
            </div>
        </div>
    )
}
export default Card;