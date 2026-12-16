import SectionHeadingComponent from "../_shared/section-heading.component";
import GraphicElementComponent from "../_shared/graphic-element.component";
import RevealOnScrollComponent from "../_shared/motion/reveal-on-scroll.component";
import StickerPhotoComponent from "../_shared/sticker-photo.component";

function RestaurantMenuBlock({ block, printMode }) {
  const formulaRow = Boolean(block.price) && !printMode;
  return (
    <div
      className={`mx-auto w-full rounded-[24px] border border-[rgba(223,160,132,0.22)] bg-white/82 px-6 py-6 text-center shadow-[0_14px_36px_rgba(127,83,66,0.08)]${formulaRow ? "" : " max-w-[430px]"}`}
    >
      <div className={`flex ${formulaRow ? "items-start justify-between gap-3 text-left" : "flex-col items-center"}`}>
        <h4 className={`text-[21px] font-bold leading-[1.08] tracking-[-0.02em] text-[var(--site-ink)] tablet:text-[23px] ${formulaRow ? "min-w-0 break-words" : "max-w-[90%]"}`}>
          {block.title}
        </h4>

        {block.price ? (
          <span className={`inline-flex rounded-full border border-[rgba(223,160,132,0.22)] bg-[rgba(246,229,218,0.68)] px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--site-orange-deep)] tablet:text-[14px] ${formulaRow ? "shrink-0 whitespace-nowrap" : "mt-3"}`}>
            {block.price}
          </span>
        ) : null}
      </div>

      {block.description && <p className="whitespace-pre-line mt-2 text-center text-[15px] leading-[1.65] text-[rgba(71,42,34,0.74)]">{block.description}</p>}
      {block.dishes.map((dish) => (
        <div key={dish.id} data-print-dish>
          {dish.separatorBefore && <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--site-orange-deep)]">{dish.separatorBefore}</p>}
          <p className="whitespace-pre-line mt-2 text-center text-[15px] leading-[1.65] text-[rgba(71,42,34,0.74)]">
            {dish.name}{dish.supplement && <small> (+{dish.supplement})</small>}
            {dish.description && <span className="block text-[0.85em] opacity-70">{dish.description}</span>}
          </p>
        </div>
      ))}
    </div>
  );
}

function RestaurantMenuCard({ menu, printMode }) {
  const menuBlocks = menu.blocks;
  const priceLabel = menu.price;

  return (
    <article
      className="rounded-[38px] border border-[rgba(223,160,132,0.24)] bg-[rgba(246,229,218,0.72)] px-6 py-8 shadow-[0_18px_48px_rgba(127,83,66,0.1)] tablet:px-8 tablet:py-9"
    >
      <div className="border-b border-[rgba(223,160,132,0.2)] pb-6 text-center">
        <div className="mx-auto max-w-[720px]">
          <div data-print-title-price-row>
            <p
              className="script-font text-[52px] font-semibold leading-none text-[var(--site-orange)] tablet:text-[64px]"
              data-print-title
            >
              {menu.title}
            </p>

            {priceLabel ? (
              <span
                className="mt-5 inline-flex w-fit rounded-full border border-[rgba(223,160,132,0.24)] bg-white/82 px-4 py-2 text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--site-orange-deep)]"
                data-print-price
              >
                {priceLabel}
              </span>
            ) : null}
          </div>

          {menu?.description ? (
            <p className="whitespace-pre-line mx-auto mt-4 max-w-[620px] text-balance text-[16px] leading-[1.75] text-[rgba(71,42,34,0.76)]">
              {menu.description}
            </p>
          ) : null}
        </div>
      </div>

      {menuBlocks.length ? (
        <div className="mt-7 grid gap-4 justify-items-center">
          {menuBlocks.map((block) => (
            <RestaurantMenuBlock key={block.id} block={block} printMode={printMode} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

export default function OtherMenusComponent({
  menus,
  printMode = false,
}) {
  if (!menus.length) {
    return null;
  }

  return (
    <section
      className="relative mt-24 overflow-visible"
      data-print-menu-section={printMode ? "true" : undefined}
    >
      {!printMode ? (
        <>
          <GraphicElementComponent
            src="/img/elements/1.webp"
            className="left-[-118px] top-[64px] hidden h-[250px] w-[250px] opacity-42 desktop:block"
            sizes="250px"
          />
          <GraphicElementComponent
            src="/img/elements/8.webp"
            className="right-[-112px] bottom-[44px] hidden h-[240px] w-[240px] opacity-40 desktop:block"
            sizes="240px"
          />
          <StickerPhotoComponent
            src="/img/photos/3.webp"
            alt="Pizza colorée"
            className="right-[-10px] top-[164px] h-[208px] w-[208px] rotate-[7deg]"
            imageSizes="208px"
            rotatePatch="8deg"
            layerClassName="z-0 desktop:z-[1]"
          />
        </>
      ) : null}

      <div className="relative z-30">
        <SectionHeadingComponent
          eyebrow="Les menus"
          title="Nos menus & formules"
          description="Retrouvez ici les formules du midi, menus complets et propositions regroupées à part de la carte, avec une présentation dédiée."
          className="print-menu-heading"
        />

        <div
          className={`mt-12 grid gap-6 ${
            menus.length > 1 ? "desktop:grid-cols-2" : "mx-auto max-w-[760px]"
          }`}
          data-print-menu-list
        >
          {menus.map((menu, index) => (
            <RevealOnScrollComponent
              key={menu.id}
              delay={index * 90}
              variant="up"
            >
              <RestaurantMenuCard menu={menu} printMode={printMode} />
            </RevealOnScrollComponent>
          ))}
        </div>
      </div>
    </section>
  );
}
