"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faDownload } from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  return (
    <header className="relative flex justify-between items-center h-24 bg-carvao-800 px-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[90%] after:h-px after:bg-white/20">
      <div className="flex">
        <svg
          fill="none"
          aria-hidden="true"
          data-tsd-source="/src/components/portfolio-chrome.tsx:9:5"
          className="h-15 w-15 text-bronze-400"
        >
          <path
            d="M7 6h26M5 10h30M9 14h22M11 16v24m6-24v24m6-24v24m6-24v24M7 42h26M5 46h30M9 14C1 14 1 3 8 3c6 0 6 8 1 8m22 3c8 0 8-11 1-11-6 0-6 8-1 8"
            stroke="currentColor"
            data-tsd-source="/src/components/portfolio-chrome.tsx:10:7"
          ></path>
        </svg>
        <div className="flex flex-col font-hanken-grotesk text-white">
          <span>Pedro Santos</span>
          <span>
            <small className="text-pedra-400 uppercase">Dev Front-end</small>
          </span>
        </div>
      </div>

      <nav>
        <ul className="flex gap-3 text-[12px] font-jetbrains text-white">
          <li>
            <span className="text-bronze-400">01</span> Sobre
          </li>
          <li>
            <span className="text-bronze-400">02</span> Projetos
          </li>
          <li>
            <span className="text-bronze-400">03</span> Contato
          </li>
        </ul>
      </nav>

      <div className="text-[12px] font-jetbrains flex gap-2 text-white cursor-pointer">
        <button>PT-BR</button>
        <span>/</span>
        <button>EN</button>

        <button>
          Currículo <FontAwesomeIcon icon={faDownload} />
        </button>
      </div>
    </header>
  );
}
