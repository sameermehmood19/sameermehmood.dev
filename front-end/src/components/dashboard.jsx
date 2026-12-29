
import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-hight">

      <section className="z-0 top-section upper font-vast flex flex-col justify-center items-center text-white mix-blend-difference">

        <h1 className="nam text-5xl text-left w-full">
          I'm Sameer
        </h1>

        <div className="w-full overflow-hidden whitespace-nowrap">
          <div className="marquee-track role text-[9rem]">

            <span className="marquee-content h-55 flex items-center pr-12">
              • AI Engineer & Designer
            </span>

            <span
              className="marquee-content h-55 flex items-center pr-12"
              aria-hidden="true"
            >
              • AI Engineer & Designer
            </span>

          </div>
        </div>

      </section>

    </div>
  );
}
