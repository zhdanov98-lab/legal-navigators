import { BuyLink } from "../components/BuyLink";
import { CoverPreview } from "../components/CoverPreview";
import { DiscountSprig, HeaderGarland, HeroCorners } from "../components/FestiveDecor";
import { PriceTag } from "../components/PriceTag";
import { SampleButton } from "../components/SampleButton";
import { BOOKS, BUNDLES, formatPages, formatPrice, type BookGroup } from "../lib/catalog";
import { SELLER, SITE, TELEGRAM_BOT_URL, telegramBotHref, telegramBotLabel } from "../lib/config";
import { withBasePath } from "../lib/config";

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
  return (
    <main>
      <HeaderGarland />
      <section className="hero">
        <div className="wrap hero-card">
          <HeroCorners />
          <div>
            <p className="discount-note">Новогодняя скидка</p>
            <div className="hero-gift">
              <strong>🎁 Отличный новогодний подарок юристу</strong>
              <span>
                Покупка в подарок разрешена{" "}
                <a href={withBasePath("/offer/#sec-5")}>п. 5.5 оферты</a>
              </span>
            </div>
            <h1>{SITE.title}</h1>
            <p className="hero-stat">
              более <strong className="page-figure">26 000</strong> страниц
            </p>
            <p>
              авторские электронные правовые навигаторы А. Ю. Жданова (ст. 1260 ГК РФ,
              9 составных произведений собственного создания, актуальность 2026–2027,
              более <strong className="page-figure page-figure-inline">26 000</strong> страниц)
            </p>
            <div className="hero-actions">
              <BuyLink>Перейти в Telegram-бот</BuyLink>
              <a className="btn btn-ghost" href="#catalog">
                Смотреть каталог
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
              <li>После оплаты ссылка на приобретенный PDF приходит в Telegram.</li>
            </ol>
          </aside>
        </div>
      </section>

      <section className="guiding-section" aria-labelledby="guiding-title">
        <div className="wrap">
          <div className="guiding-notice">
            <h2 id="guiding-title">Руководящие правовые позиции для судов с 04.09.2026</h2>
            <p>
              С 04.09.2026 правовые позиции Верховного Суда РФ, Конституционного Суда РФ и Высшего Арбитражного Суда РФ, включённые в эти сборники, носят для судов руководящий характер (Федеральный конституционный закон от 04.08.2026 № 3-ФКЗ).
            </p>
          </div>
        </div>
      </section>

      <section className="section value-section" id="why">
        <div className="wrap">
          <h2>Почему эти справочники необходимы в судебной работе</h2>
          <p className="lead value-lead">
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
            и устаревшего. Более полного собрания в России не существует.
          </p>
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
              <p>После оплаты ссылка на приобретенный PDF приходит в Telegram.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="catalog">
        <div className="wrap">
          <h2>Каталог справочников-навигаторов</h2>
          <div className="discount-heading">
            <p className="discount-note catalog-note">Новогодняя скидка</p>
            <DiscountSprig />
          </div>
          <p className="lead">
            Девять составных произведений собственного создания. Каждый файл — авторский
            электронный правовой навигатор в формате PDF с актуальностью 2026–2027.
          </p>
          <h3 className="group-title">Компактные справочники</h3>
          <BookGrid group="compact" />
          <h3 className="group-title">Крупные справочники</h3>
          <BookGrid group="large" />
          <h3 className="group-title">Тематические навигаторы</h3>
          <p className="lead">
            Тематические справочники: № 10 по спорам о недвижимости, жилье и земле, № 11 по Гражданскому
            процессуальному кодексу РФ и № 12 по Арбитражному процессуальному кодексу РФ с постатейными
            разъяснениями. Они продаются отдельно и не входят в комплекты из девяти базовых справочников.
          </p>
          <BookGrid group="thematic" />
        </div>
      </section>

      <section className="section" id="bundles">
        <div className="wrap">
          <h2>Комплекты</h2>
          <div className="discount-heading">
            <p className="discount-note catalog-note">Новогодняя скидка</p>
            <DiscountSprig />
          </div>
          <p className="lead">
            Мини-наборы, конструктор и полный комплект оформляются в том же Telegram-боте.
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
                        все 9 справочников, более{" "}
                        <strong className="page-figure page-figure-card">26 000</strong> страниц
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

      <section className="section" id="payment">
        <div className="wrap split">
          <article className="panel">
            <h3>Условия оплаты и получения</h3>
            <ul>
              <li>Онлайн-оплата проходит через Robokassa: банковские карты МИР, Visa, Mastercard и СБП.</li>
              <li>После оплаты на email автоматически направляется чек НПД от ФНС России.</li>
              <li>Сразу после подтверждения платежа Telegram-бот выдаёт ссылку на PDF.</li>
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
              <li>Срок рассмотрения — до 10 календарных дней. Подробный порядок изложен в оферте.</li>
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
