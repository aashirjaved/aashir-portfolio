import { TrackedLink } from "./tracked-link";

// Entry to the playable 3D portfolio at /play (a Unity WebGL build in public/play).
export function PlayCard() {
  return (
    <TrackedLink
      event="play_open"
      data={{ from: "home" }}
      href="/play"
      data-reveal
      className="card group relative mt-4 flex flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink/30 md:flex-row md:items-center md:gap-10 md:p-9"
    >
      <div aria-hidden className="play-art relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-[20px] md:mb-0 md:w-[46%]">
        <img src="/play/og.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        <span className="label absolute left-4 top-4 flex items-center gap-2 rounded-full bg-paper/80 px-3 py-1.5 text-[10.5px] text-clear backdrop-blur">
          <span className="pulse anim h-1.5 w-1.5 rounded-full bg-clear" />
          Playable
        </span>
      </div>
      <div className="flex flex-1 flex-col">
        <p className="label text-mute">Aashir.World · 3D · phone first</p>
        <h3 className="mt-4 text-[30px] font-bold tracking-tight md:text-[42px]">Play the portfolio.</h3>
        <p className="mt-3 text-[18px] leading-snug text-ink md:text-[22px]">
          Fly a compliance agent across four islands. Clear the Kleido, ID Reader, Magzi and identity files, then bring them to review.
        </p>
        <p className="mt-2 text-[15px] text-ink-2">About two minutes. Touch, keyboard or gamepad. The same work as this page, as a game.</p>
        <span className="label mt-6 inline-flex items-center gap-2 text-clear">
          Start the run
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </span>
      </div>
    </TrackedLink>
  );
}
