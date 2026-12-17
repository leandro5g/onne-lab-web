import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { ActionLink } from "@/shared/components/ui/action-link";
import { site } from "@/shared/config/site";

/** 404: diz o que aconteceu e oferece os dois caminhos úteis (início e WhatsApp). */
export function NotFoundScreen() {
  return (
    <>
      <a href="#conteudo" className="sr-only z-30 bg-foreground px-4 py-3 text-background focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-hidden outline-none">
        <div className="wrap relative z-1 flex flex-1 flex-col justify-center pb-24">
          <p className="text-lg text-muted-foreground">Erro 404</p>
          <h1 className="mt-4 max-w-[14em] text-display font-semibold text-balance max-md:text-display-sm">
            Esta página não existe, ou mudou de lugar.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <ActionLink href="/" className="ml-4.25">Voltar para o início</ActionLink>
            <a href={site.contact.whatsappUrl} className="nav-link inline-flex min-h-11 items-center font-semibold">
              Conversar no WhatsApp
            </a>
          </div>
        </div>
        <div aria-hidden="true" className="ribbon-area">
          <i className="ribbon left-[78%] opacity-60 max-md:left-[88%]">
            <b className="ribbon-fold" />
          </i>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
