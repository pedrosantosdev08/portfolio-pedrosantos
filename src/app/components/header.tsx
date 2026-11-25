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
          <li className="cursor-pointer">
            <a href="#sobre"><span className="text-bronze-400 ">01</span> Sobre</a>
          </li>
          <li className="cursor-pointer">
            <a href="#projetos"><span className="text-bronze-400 ">02</span> Projetos</a>
          </li>
          <li className="cursor-pointer">
            <a href="#contato"><span className="text-bronze-400 ">03</span> Contato</a>
          </li>
        </ul>
      </nav>

      <div className="text-[12px] font-jetbrains flex gap-4 text-white ">
        <div className="flex gap-2">
            <button className="cursor-pointer">PT-BR</button>
            <span>/</span>
            <button className="cursor-pointer">EN</button>
        </div>

        <div>
            <button className="cursor-pointer">
              Currículo <FontAwesomeIcon icon={faDownload} />
            </button>
        </div>
      </div>
    </header>
  );
}
