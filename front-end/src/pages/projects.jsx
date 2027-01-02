
import "../styles/projects.css";

export default function Projects() {
    return (
        <div className="project-outer h-screen">

            {/* Moving diagonal mobile background */}
            <div className="project-animation" aria-hidden="true">

                <div className="project-track">

                    {/* <img
                        src="/projects-bg.png"
                        className="project-mobile-image image-one"
                        alt=""
                    /> */}

                    <img
                        src="/projects-bg.png"
                        className="project-mobile-image image-two"
                        alt=""
                    />

                </div>

            </div>

            {/* Stationary project heading */}
            <div className="w-full h-screen flex flex-col items-center justify-center pro-bg">

                <p className="text-white text-[25px] sat-text">
                    GET STARTED
                </p>

                <p className="text-white text-[150px] pro-font">
                    PROJECTS
                </p>

            </div>

        </div>
    );
}
