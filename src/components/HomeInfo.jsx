import React from 'react'
import { Link } from 'react-router-dom';
import { arrow } from '../assets/icons';

const InfoBox = ({ text, link, btnText }) => (
    <div className="info-box">
        <p className="font-medium sm:text-xl text-center">{text}</p>
        <Link
            to={link}
            className="neo-brutalism-white neo-btn flex items-center gap-2 whitespace-nowrap"
        >
            {btnText}
            <img src={arrow} className="w-4 h-4 object-contain"></img>
        </Link>
    </div>
)

const renderContent = {
    1: (
        <h1 className='sm:text-xl sm:leading-snug text-center
        neo-brutalism-blue py-4 px-8 text-white mx-5'>
            Hi, I am <span className="font-semibold">Trusha </span>👋
            <br />
            An AI Engineer from India
        </h1>
    ),
    2: (
        <InfoBox
            text="Welcome to my portfolio!"
            link="/about"
            btnText="Learn More"
        />
    ),
    3: (
        <InfoBox
            text="Led the development of an AI-powered chatbot, enhancing user engagement and support efficiency."
            link="/projects"
            btnText="Visit my portfolio"
        />
    ),
    4: (
        <InfoBox
            text="Passionate about leveraging AI to solve real-world problems and create innovative solutions."
            link="/contact"
            btnText="Get in Touch"
        />
    ),
}

const HomeInfo = ({ currentStage }) => {
    console.log("Current Stage:", currentStage);
    return renderContent[currentStage] || null;
}

export default HomeInfo