import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { ActionLink } from "@/shared/components/ui/action-link";
import { site } from "@/shared/config/site";

/** 404: diz o que aconteceu e oferece os dois caminhos úteis (início e WhatsApp). */
export function NotFoundScreen() {
  return (
    <>
      <main className="relative flex min-h-svh flex-col overflow-hidden">
        <SiteHeader />
        <div className="relative z-1 flex flex-1 flex-col justify-center px-(--margin) pb-24">
          <p className="text-lg text-muted-foreground">Erro 404</p>
          <h1 className="mt-4 max-w-[14em] text-[clamp(30px,4.2vw,60px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
            Esta página não existe, ou mudou de lugar.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <ActionLink href="/">Voltar para o início</ActionLink>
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
