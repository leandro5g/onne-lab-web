import Image from "next/image";

import { site, whatsappLink } from "@/shared/config/site";

import { story } from "@/features/home/config/content";

import { ArrowIcon } from "./icons";
import { SectionHead } from "./section-head";
import { storyScenes } from "./story-scenes";

/** Nossa história: linha do tempo que enche com a rolagem, com uma cena por capítulo. Sem datas nem cargos. */
export function StorySection() {
  return (
    <section id="empresa" aria-labelledby="historia-titulo" className="section bg-surface">
      {/* âncora antiga do site anterior */}
      <span id="sobre" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="historia-titulo" title={story.title} lead={story.lead} />
        <ol className="story">
          {story.chapters.map((chapter) => (
            <li key={chapter.id} data-scene className="chapter">
              <figure data-reveal={2} aria-hidden="true">{storyScenes[chapter.id]}</figure>
              <div data-reveal={2} className="chapter-text">
                <h3>{chapter.name}</h3>
                <p>{chapter.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div data-reveal className="founder">
          <Image src="/fundador.webp" alt={story.photoAlt(site.founder.name)} width={76} height={76} className="size-19 shrink-0 rounded-full object-cover" />
          <div>
            <p>{story.founder(site.founder.name)}</p>
            <a href={whatsappLink(story.message)} className="arrow-link mt-0.5">{story.action}<ArrowIcon /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
