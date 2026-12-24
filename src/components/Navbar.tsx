import {useRef} from 'react';
import {Menu, X} from 'lucide-react';
import {goTo} from '../lib/useWhereabouts';
import {sections, type SectionId, type ThemeId} from '../themes';

export function Navbar({theme, reading}: {theme: ThemeId; reading: SectionId}) {
  const menu = useRef<HTMLDialogElement>(null);

  const links = sections.map((s) => (
    <a
      key={s.id}
      href={`#${s.id}`}
      aria-current={reading === s.id ? 'location' : undefined}
      onClick={(event) => {
        event.preventDefault();
        menu.current?.close();
        goTo(s.id);
      }}
    >
      {s.name}
    </a>
  ));

  return (
    <nav className={`navbar theme-${theme}`} aria-label="Sections">
      <div className="wrap">
        <b className="logo">voku</b>
        <div className="nav-links">{links}</div>
        <button type="button" className="nav-toggle" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={menu} className={`nav-menu theme-${theme}`} aria-label="Sections">
        <button type="button" className="nav-toggle" aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X size={28} aria-hidden="true" />
        </button>
        {links}
      </dialog>
    </nav>
  );
}
