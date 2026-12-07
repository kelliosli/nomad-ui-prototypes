import { Link } from 'react-router'
import { GlassCard, RatingLink } from '../components/GlassCard'
import { Tx } from '../components/Tx'
import { useI18n } from '../i18n/context'

export function RoleChooser() {
  const { t } = useI18n()
  return (
    <main className="wrap home">
      <section className="rating-intro" aria-labelledby="rating-intro-title">
        <h1 id="rating-intro-title" className="rating-intro__title">
          {t.home.ratingIntroTitle}
        </h1>
        <p className="rating-intro__text">{t.home.ratingIntroText}</p>
        <Link className="rating-intro__how" to="/rating/how">
          <Tx text={t.home.ratingHowLink} />
        </Link>
      </section>

      <h2 className="home__title">
        <span>{t.home.titleLead}</span> <span className="accent">{t.home.titleAccent}</span>
      </h2>
      <p className="home__sub">{t.home.subtitle}</p>

      <p className="kicker">{t.home.forPlayers}</p>
      <div className="players">
        <GlassCard
          variant="hero"
          n="01"
          title={t.home.playTitle}
          text={t.home.playText}
          href="/tournaments"
          cta={{ href: '/tournaments', label: t.home.playCta }}
        />
        <GlassCard n="02" title={t.home.trainTitle} text={t.home.trainText} href="/train" />
        <GlassCard n="03" title={t.home.bookTitle} text={t.home.bookText} href="/booking" />
      </div>

      <p className="kicker kicker--pro">
        <span className="kicker__mark" aria-hidden="true" />
        {t.home.forPros}
      </p>
      <div className="pros">
        <GlassCard n="04" title={t.home.runTitle} text={t.home.runText} href="/organize" />
        <GlassCard n="05" title={t.home.coachTitle} text={t.home.coachText} href="/coach" />
        <GlassCard n="06" title={t.home.clubTitle} text={t.home.clubText} href="/club-admin" />
      </div>

      <RatingLink>{t.home.ratingLink}</RatingLink>
    </main>
  )
}
