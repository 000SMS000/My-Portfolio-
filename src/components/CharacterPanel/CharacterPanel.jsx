import character from "../../assets/images/character.webp";
import hud from "../../assets/svg/hud.svg";
import ScrollIndicator from "../ScrollIndicator";

export default function CharacterPanel() {
  return (
    <section className="character-panel relative isolate overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0B1118]/70">
      
      {/* Glow */}
      <div className="character-panel__glow" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center h-full">

        {/* Intro */}
        <div className="text-center character-panel__intro">

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-green-400/70 sm:text-xs">
            Web Developer // Portfolio
          </p>

          <h1 className="text-[clamp(2.5rem,8vw,4rem)] font-black leading-none tracking-[0.16em] text-white drop-shadow-lg sm:tracking-[0.2em]">
            MAHMOUD
          </h1>

          <p className="mt-2 text-[clamp(1rem,3vw,1.35rem)] font-bold tracking-[0.14em] text-green-400">
            FULL STACK DEVELOPER
          </p>

          <p className="max-w-xl px-5 mx-auto mt-4 text-sm leading-6 text-slate-300 sm:text-base">
            I build modern, responsive and scalable web applications with clean
            code and great user experience.
          </p>

        </div>

        {/* Character area */}
        <div
          className="character-panel__viewport"
          aria-hidden="true"
        >
          <div className="character-panel__ring character-panel__ring--outer" />
          <div className="character-panel__ring character-panel__ring--middle" />
          <div className="character-panel__ring character-panel__ring--inner" />

          <img
            src={character}
            alt=""
            className="character-panel__character"
          />
        </div>

        {/* HUD */}
        <img
          src={hud}
          alt=""
          className="character-panel__hud"
          aria-hidden="true"
        />

        {/* Availability */}
        <div className="character-panel__status" aria-hidden="true">
          <span className="character-panel__status-dot" />
          <span>AVAILABLE FOR WORK</span>
        </div>

        {/* Scroll */}
        <div className="absolute left-0 right-0 flex justify-center bottom-3">
          <ScrollIndicator />
        </div>

      </div>
    </section>
  );
}