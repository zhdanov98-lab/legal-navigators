import { BenefitCalculator } from "../components/BenefitCalculator";
import { BuyLink } from "../components/BuyLink";
import { StarterCounter } from "../components/StarterCounter";
import { CoverPreview } from "../components/CoverPreview";
import { DiscountSprig, HeaderGarland, HeroCorners } from "../components/FestiveDecor";
import { PriceTag } from "../components/PriceTag";
import { SampleButton } from "../components/SampleButton";
import {
  BASE9_PAGES,
  FULL15_BOOKS,
  FULL15_BOOKS_COUNT,
  FULL15_PAGES,
  SEPARATE_15_SUM,
  BOOKS,
  BUNDLES,
  TOTAL_BOOKS_COUNT,
  ALL_BOOKS_COUNT,
  ALL_PAGES,
  TOTAL_PAGES,
  TOTAL_PAGES_ROUNDED_DOWN,
  formatPages,
  formatPrice,
  type BookGroup,
} from "../lib/catalog";
import { SELLER, SITE, TELEGRAM_BOT_URL, telegramBotHref, telegramBotLabel, withBasePath } from "../lib/config";

function BookGrid({ group }: { group: BookGroup }) {
  return (
    <div className="catalog">
      {BOOKS.filter((book) => book.group === group).map((book) => (
        <article className="book-card" key={book.id} id={book.id}>
          <CoverPreview src={book.cover} title={book.shortTitle} />
          <div className="meta-row">
            <span>{formatPages(book.pages)}</span>
            <PriceTag
              regular={formatPrice(book.regularPrice)}
              current={formatPrice(book.price)}
            />
          </div>
          <h3>
            {book.number}. {book.title}
          </h3>
          <p>{book.description}</p>
          <p className="legal-near">
            <strong>🎁 {book.bonus}</strong>
          </p>
          <div className="card-actions">
            <SampleButton
              bookId={book.id}
              title={book.shortTitle}
              sampleFileHint={book.sampleFileHint}
            />
            <BuyLink start={book.telegramStart} />
          </div>
          <p className="legal-near">
            Перед оплатой ознакомьтесь с{" "}
            <a href={withBasePath("/offer/")}>Публичной офертой</a> и{" "}
            <a href={withBasePath("/privacy/")}>Политикой обработки ПДн</a>.
          </p>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  const totalPagesRounded = TOTAL_PAGES_ROUNDED_DOWN.toLocaleString("ru-RU");
  const totalPagesExact = TOTAL_PAGES.toLocaleString("ru-RU");
  const base9PagesExact = BASE9_PAGES.toLocaleString("ru-RU");
  const full15PagesExact = FULL15_PAGES.toLocaleString("ru-RU");
  const allPagesExact = ALL_PAGES.toLocaleString("ru-RU");

  return (
    <main>
      <HeaderGarland />
      <section className="hero">
        <div className="wrap hero-card">
          <HeroCorners />
          <div>
            <p className="discount-note">Новогодняя скидка −30% от средней цены по рынку</p>
            <div className="hero-gift">
              <strong>🎁 Отличный новогодний подарок юристу</strong>
              <span>
                Покупка в подарок разрешена{" "}
                <a href={withBasePath("/offer/#sec-5")}>п. 5.5 оферты</a>
              </span>
            </div>
            <h1>{SITE.title}</h1>
            <p className="hero-stat">
              более <strong className="page-figure">{totalPagesRounded}</strong> страниц
            </p>
            <p>
              авторские электронные правовые навигаторы А. Ю. Жданова (ст. 1260 ГК РФ,{" "}
              {TOTAL_BOOKS_COUNT} основных составных произведений собственного создания,
              актуальность по состоянию на 01.01.2027, ровно{" "}
              <strong className="page-figure page-figure-inline">{totalPagesExact}</strong>{" "}
              страниц + 4 бесплатные прикладные памятки в подарок)
            </p>
            <div className="hero-actions">
              <BuyLink>Перейти в Telegram-бот</BuyLink>
              <a className="btn btn-ghost" href="#catalog">
                Смотреть каталог ({ALL_BOOKS_COUNT} книг)
              </a>
            </div>
          </div>
          <aside className="hero-aside">
            <h2>Как купить</h2>
            <ol>
              <li>Выбираете нужный справочник.</li>
              <li>Качаете ознакомительный фрагмент (PDF).</li>
              <li>
                Оплата – в бот{" "}
                <a href={telegramBotHref()} rel="noopener noreferrer">
                  {telegramBotLabel()}
                </a>{" "}
                (
                <a href={telegramBotHref()} rel="noopener noreferrer">
                  {TELEGRAM_BOT_URL}
                </a>
                ), через Robokassa.
              </li>
              <li>После оплаты ссылка на приобретённый PDF и бонусы приходят в Telegram.</li>
            </ol>
          </aside>
        </div>
      </section>

      <section className="guiding-section" aria-labelledby="guiding-title">
        <div className="wrap">
          <div className="guiding-notice">
            <h2 id="guiding-title">Руководящие правовые позиции для судов с 04.09.2026</h2>
            <p>
              С 04.09.2026 правовые позиции Верховного Суда РФ и сохранившие силу разъяснения
              Высшего Арбитражного Суда РФ носят для судов руководящий характер (Федеральный
              конституционный закон от 04.08.2026 № 3-ФКЗ), а правовые позиции Конституционного
              Суда РФ обязательны для всех судов.
            </p>
          </div>
        </div>
      </section>

      <section className="section value-section" id="why">
        <div className="wrap">
          <h2>Почему эти справочники необходимы в судебной работе</h2>
          <p className="lead">
            Федеральный конституционный закон от 04.08.2026 № 3-ФКЗ (вступил в силу 4 сентября 2026 года)
            в части 4 статьи 19 Федерального конституционного закона «О судебной системе РФ» и в части 3 статьи 5 Федерального конституционного закона «О Верховном Суде РФ»
            закрепил руководящий характер разъяснений Пленума Верховного Суда РФ и контроль Пленума за тем, как
            нижестоящие суды учитывают правовые позиции из трёх прямо названных источников:
          </p>
          <div className="value-grid">
            <article className="value-card">
              <b>1</b>
              <h3>Постановления Пленума Верховного Суда РФ</h3>
            </article>
            <article className="value-card">
              <b>2</b>
              <h3>Постановления Президиума Верховного Суда РФ</h3>
              <p>
                на практике сюда относятся и утверждаемые Президиумом обзоры судебной практики,
                и его надзорные постановления по конкретным делам
              </p>
            </article>
            <article className="value-card">
              <b>3</b>
              <h3>Сохранившие силу постановления Пленума Высшего Арбитражного Суда РФ</h3>
            </article>
          </div>
          <p className="value-takeaway">
            В этой коллекции собраны правовые позиции из всех трёх источников закона (а также полный
            навигатор по действующим постановлениям Конституционного Суда РФ). Только действующие акты – ничего лишнего
            и устаревшего. Актуальность новых тематических сборников и бонусов – по состоянию на 01.01.2027.
          </p>
        </div>
      </section>

      <section className="section" id="bonuses">
        <div className="wrap">
          <h2>🎁 Бесплатные бонусы к каждой покупке (актуальность на 01.01.2027)</h2>
          <p className="lead">
            Маленькие прикладные памятки не продаются отдельно – они идут бесплатным подарком к своим основным книгам, вместе с шаблонами документов, шпаргалками в суд и доступом в канал обновлений.
          </p>
          <div className="value-grid">
            <article className="value-card">
              <b>3 / 12 мес.</b>
              <h3>Канал обновлений и мини-гайд по 3-ФКЗ</h3>
              <p>
                К каждой из {TOTAL_BOOKS_COUNT} книг – 3 месяца бесплатного доступа в закрытый
                Telegram-канал «Правовые навигаторы – Обновления» (к комплектам – 12 месяцев)
                и универсальный мини-гайд по 3-ФКЗ с готовыми абзацами для исков и жалоб.
              </p>
            </article>
            <article className="value-card">
              <b>4 памятки</b>
              <h3>Прикладные памятки в подарок к книгам № 13–15</h3>
              <p>
                К «Банкротству» – Памятка для граждан по банкротству физлиц (25 стр.);
                к «Налогам» – Прикладная памятка «Налоговые споры и проверки» (20 стр.);
                к «Исполнительному производству» – сразу 2 памятки: для взыскателя (14 стр.) и для должника (12 стр.).
              </p>
            </article>
            <article className="value-card">
              <b>.docx + PDF</b>
              <h3>Шаблоны документов и шпаргалки в суд</h3>
              <p>
                К каждому из 5 тематических направлений (Недвижимость, ГПК и АПК, Банкротство,
                Налоги, Исполнительное производство) – одностраничная PDF-шпаргалка в судебное
                заседание (сроки, подсудность, госпошлины на 01.01.2027) и пакет из 5–6 готовых шаблонов .docx.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <h2>Как купить</h2>
          <div className="steps steps-four">
            <article className="step">
              <b>Шаг 1</b>
              <p>Выбираете нужный справочник.</p>
            </article>
            <article className="step">
              <b>Шаг 2</b>
              <p>Качаете ознакомительный фрагмент (PDF).</p>
            </article>
            <article className="step">
              <b>Шаг 3</b>
              <p>
                Оплата – в бот{" "}
                <a href={telegramBotHref()} rel="noopener noreferrer">
                  {telegramBotLabel()}
                </a>{" "}
                (
                <a href={telegramBotHref()} rel="noopener noreferrer">
                  {TELEGRAM_BOT_URL}
                </a>
                ), через Robokassa.
              </p>
            </article>
            <article className="step">
              <b>Шаг 4</b>
              <p>После оплаты ссылка на приобретённый PDF и все бонусы приходят в Telegram.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="catalog">
        <div className="wrap">
          <h2>Каталог справочников-навигаторов ({TOTAL_BOOKS_COUNT} основных книг)</h2>
          <div className="discount-heading">
            <p className="discount-note catalog-note">Новогодняя скидка −30% от средней цены конкурентов</p>
            <DiscountSprig />
          </div>
          <p className="lead">
            {TOTAL_BOOKS_COUNT} основных составных произведений собственного создания общим объёмом{" "}
            {totalPagesExact} страниц (9 базовых сборников судебной практики и 7 тематических изданий на 01.01.2027).
            Каждый файл – авторский электронный правовой навигатор в формате PDF.
          </p>
          <h3 className="group-title">Компактные базовые справочники</h3>
          <BookGrid group="compact" />
          <h3 className="group-title">Крупные базовые справочники</h3>
          <BookGrid group="large" />
          <h3 className="group-title">Тематические навигаторы (актуальность на 01.01.2027)</h3>
          <p className="lead">
            Семь тематических изданий: № 10 Недвижимость, жильё и земля; № 11 ГПК РФ и № 12 АПК РФ
            с постатейными разъяснениями; № 13 Банкротство и субсидиарная ответственность; № 14 Налоги;
            № 15 Исполнительное производство; № 16 Рекомендации профессионального юриста для риелторов. К каждому приложены бесплатные бонусы (памятки, шаблоны .docx,
            шпаргалки в суд, мини-гайд по 3-ФКЗ и 3 месяца обновлений).
          </p>
          <BookGrid group="thematic" />
        </div>
      </section>

      <section className="section" id="special">
        <div className="wrap">
          <h2>Спецпроекты / Криминология и аналитика</h2>
          <p className="lead">
            Книга № 17 – аналитический спецпроект, который не относится к юридическим справочникам
            и не входит в юридические комплекты. Она продаётся отдельно через того же Telegram-бота.
            Всего в каталоге {ALL_BOOKS_COUNT} книг общим объёмом {allPagesExact} страниц
            ({TOTAL_BOOKS_COUNT} юридических книг и 1 спецпроект). Возрастное ограничение 18+.
          </p>
          <BookGrid group="special" />
        </div>
      </section>

      <section className="section" id="bundles">
        <div className="wrap">
          <h2>Комплекты</h2>
          <div className="discount-heading">
            <p className="discount-note catalog-note">Новогодняя скидка + 12 месяцев канала обновлений</p>
            <DiscountSprig />
          </div>
          <p className="lead">
            Мини-наборы, конструктор и полный базовый комплект оформляются в том же Telegram-боте.
            НДС не облагается: применяется НПД.
          </p>
          <div className="bundles">
            {BUNDLES.map((bundle) => (
              <article
                className={bundle.id === "full" || bundle.id === "full-updates" ? "bundle-card featured" : "bundle-card"}
                key={bundle.id}
              >
                {"badge" in bundle ? <span className="hit-badge">{bundle.badge}</span> : null}
                <div className="meta-row">
                  <span>
                    {bundle.id === "full" ? (
                      <>
                        все 9 базовых справочников,{" "}
                        <strong className="page-figure page-figure-card">{base9PagesExact}</strong> стр. + 12 мес. обновлений
                      </>
                    ) : (
                      bundle.detail
                    )}
                  </span>
                  <PriceTag
                    regular={bundle.regularPriceLabel}
                    current={bundle.priceLabel}
                  />
                </div>
                <h3>{bundle.title}</h3>
                <p>{bundle.description}</p>
                <div className="bundle-actions">
                  <BuyLink start={bundle.telegramStart} />
                </div>
                <p className="legal-near">
                  Условия: <a href={withBasePath("/offer/")}>Публичная оферта</a> ·{" "}
                  <a href={withBasePath("/privacy/")}>Политика обработки ПДн</a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="full15">
        <div className="wrap">
          <h2>Полный комплект: все {FULL15_BOOKS_COUNT} книг ({full15PagesExact} стр.)</h2>
          <p className="lead">
            Все {FULL15_BOOKS_COUNT} книг по отдельности стоят {formatPrice(SEPARATE_15_SUM)}. Полным комплектом –
            значительно выгоднее. Актуальность на 01.01.2027. Владельцы полного комплекта выбирают тему следующей
            книги 2027 года в голосовании в закрытом канале обновлений.
          </p>
          <div className="bundles">
            <article className="bundle-card featured">
              <span className="hit-badge">Выгодно</span>
              <div className="meta-row">
                <span>все {FULL15_BOOKS_COUNT} книг, {full15PagesExact} стр.</span>
                <PriceTag regular={formatPrice(SEPARATE_15_SUM)} current="7 990 ₽" />
              </div>
              <h3>Полный комплект: все 15 книг ({full15PagesExact} стр.)</h3>
              <p>
                Единовременный доступ ко всем 15 авторским справочникам-навигаторам и бесплатные бонусы к ним.
                Купили одну книгу – в течение 7 дней можно доплатить только разницу: оплаченная сумма засчитывается полностью.
              </p>
              <div className="bundle-actions">
                <BuyLink start="bundle_all15" />
              </div>
            </article>
            <article className="bundle-card featured">
              <span className="hit-badge">С обновлениями</span>
              <div className="meta-row">
                <span>все {FULL15_BOOKS_COUNT} книг + обновления на 12 мес.</span>
                <PriceTag regular={formatPrice(SEPARATE_15_SUM + 2000)} current="9 990 ₽" />
              </div>
              <h3>Полный комплект: все 15 книг + обновления на 12 мес.</h3>
              <p>
                Все 15 книг и обновлённые редакции, выпускаемые в течение 12 месяцев после покупки, плюс 12 месяцев
                доступа в закрытый канал обновлений.
              </p>
              <div className="bundle-actions">
                <BuyLink start="bundle_all15_2027" />
              </div>
            </article>
            <article className="bundle-card featured">
              <span className="hit-badge">Первые 50 покупателей</span>
              <div className="meta-row">
                <span>все 15 книг + 12 мес. обновлений + скидка 50% на новые тематические книги 2027 года</span>
                <PriceTag regular="9 990 ₽" current="6 990 ₽" />
              </div>
              <h3>Стартовый комплект 2027</h3>
              <p>
                Для первых 50 покупателей полного комплекта: все 15 книг, 12 месяцев обновлений и скидка 50% на все
                новые тематические книги 2027 года, включая книгу для риелторов.
              </p>
              <StarterCounter limit={50} />
              <div className="bundle-actions">
                <BuyLink start="bundle_start15" />
              </div>
            </article>
            <article className="bundle-card">
              <div className="meta-row">
                <span>до 5 юристов одной организации</span>
                <PriceTag regular="49 950 ₽" current="19 900 ₽" />
              </div>
              <h3>Офисная лицензия (до 5 юристов): все 15 книг + 12 мес. обновлений</h3>
              <p>
                Один заказ руководителя – и навигаторами пользуются до 5 юристов одной юридической фирмы или
                юридического отдела, без передачи третьим лицам.
              </p>
              <div className="bundle-actions">
                <BuyLink start="bundle_office5" />
              </div>
            </article>
          </div>

          <h3 className="group-title" id="calculator">Калькулятор выгоды</h3>
          <BenefitCalculator
            books={FULL15_BOOKS.map((book) => ({
              id: book.id,
              number: book.number,
              shortTitle: book.shortTitle,
              price: book.price,
            }))}
            fullPrice={7990}
            fullUpdatesPrice={9990}
          />

          <div className="value-grid mechanics-grid">
            <article className="value-card">
              <b>PDF, 2 стр.</b>
              <h3>🎁 Бесплатный мини-гайд по 3-ФКЗ</h3>
              <p>
                Что изменилось с 04.09.2026 и как ссылаться на практику Верховного Суда РФ и Конституционного Суда РФ,
                плюс обзор всех 15 навигаторов. Можно скачать здесь или получить в Telegram-боте.
              </p>
              <div className="hero-actions">
                <a className="btn btn-line" href={withBasePath("/samples/lead-magnet-2027.pdf")}>
                  Скачать мини-гайд (PDF)
                </a>
                <a className="btn btn-ghost" href={telegramBotHref("lead_magnet")} rel="noopener noreferrer">
                  Получить в боте
                </a>
              </div>
            </article>
            <article className="value-card">
              <b>−10%</b>
              <h3>🤝 Приведи коллегу</h3>
              <p>
                Персональная ссылка – в главном меню бота. Коллега получает скидку 10% на первый заказ (скидки не
                суммируются – применяется самая выгодная). После оплаты его заказа Вы выбираете награду: +1 любая
                недостающая книга бесплатно или +3 месяца доступа в канал обновлений.
              </p>
              <div className="hero-actions">
                <a className="btn btn-line" href={telegramBotHref()} rel="noopener noreferrer">
                  Открыть бота
                </a>
              </div>
            </article>
            <article className="value-card">
              <b>7 дней</b>
              <h3>⬆️ Апгрейд с зачётом 100% цены первой книги</h3>
              <p>
                После оплаты любой книги бот присылает персональную кнопку «Доплатить разницу и забрать все 15 книг».
                Предложение действует 7 дней, доплата равна цене полного комплекта за вычетом оплаченной суммы.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="payment">
        <div className="wrap split">
          <article className="panel">
            <h3>Условия оплаты и получения</h3>
            <ul>
              <li>Онлайн-оплата проходит через Robokassa: банковские карты МИР, Visa, Mastercard и СБП.</li>
              <li>После оплаты на email автоматически направляется чек НПД от ФНС России.</li>
              <li>Сразу после подтверждения платежа Telegram-бот выдаёт ссылку на PDF и все бонусы.</li>
              <li>Реквизиты банковских карт продавец не получает и не хранит.</li>
              <li>
                Оплата означает акцепт <a href={withBasePath("/offer/")}>Публичной оферты</a>. Обработка
                данных описана в <a href={withBasePath("/privacy/")}>Политике обработки ПДн</a>.
              </li>
            </ul>
          </article>
          <article className="panel" id="refund">
            <h3>Условия возврата и отмены</h3>
            <ul>
              <li>Возврат рассматривается по правилам Публичной оферты и законодательства РФ о цифровых материалах.</li>
              <li>Если по вине продавца нельзя получить рабочую ссылку или открыть PDF, покупатель вправе требовать устранения недостатка либо возврата.</li>
              <li>После надлежащей выдачи доступа возврат за цифровой продукт надлежащего качества не производится.</li>
              <li>
                Заявление направляется на{" "}
                <a href={`mailto:${SELLER.email}`}>{SELLER.email}</a> с Telegram ID,
                датой оплаты и чеком НПД.
              </li>
              <li>Срок рассмотрения – до 10 календарных дней. Подробный порядок изложен в оферте.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section" id="contacts">
        <div className="wrap contacts">
          <article className="contact-card">
            <h2>Реквизиты и контакты</h2>
            <table className="req-table">
              <tbody>
                <tr>
                  <th>Статус</th>
                  <td>Самозанятый (плательщик НПД): {SELLER.fullName}</td>
                </tr>
                <tr>
                  <th>ИНН</th>
                  <td>{SELLER.inn}</td>
                </tr>
                <tr>
                  <th>Город</th>
                  <td>{SELLER.city}</td>
                </tr>
                <tr>
                  <th>Телефон</th>
                  <td>
                    <a href={SELLER.phoneHref}>{SELLER.phone}</a>
                  </td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>
                    <a href={`mailto:${SELLER.email}`}>{SELLER.email}</a>
                  </td>
                </tr>
                <tr>
                  <th>Telegram-бот</th>
                  <td>
                    <a href={telegramBotHref()} rel="noopener noreferrer">
                      {telegramBotLabel()}
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </article>
          <article className="contact-card">
            <h2>Поддержка</h2>
            <p className="lead">
              По вопросам доступа, повторной выдачи ссылки, чека НПД и возврата пишите на
              электронную почту или звоните по указанному телефону.
            </p>
            <div className="hero-actions">
              <BuyLink>Перейти в Telegram-бот</BuyLink>
              <a className="btn btn-line" href={`mailto:${SELLER.email}`}>
                Написать на email
              </a>
            </div>
            <p className="legal-near">
              Документы: <a href={withBasePath("/offer/")}>/offer</a> · <a href={withBasePath("/privacy/")}>/privacy</a>
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
