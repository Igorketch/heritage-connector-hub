import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { Footer } from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Target, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { SEO } from '@/components/SEO';
import voeux2027 from '@/assets/IMH_Voeux_2027_v4.png.asset.json';

const Index = () => {
  const { t, language } = useLanguage();

  const sections = [
    {
      title: t('index.card.history'),
      description: t('index.card.history_desc'),
      icon: BookOpen,
      href: '/context',
      color: 'heritage-gold',
    },
    {
      title: t('index.card.peoples'),
      description: t('index.card.peoples_desc'),
      icon: Users,
      href: '/peoples',
      color: 'heritage-terracotta',
    },
    {
      title: t('index.card.mission'),
      description: t('index.card.mission_desc'),
      icon: Target,
      href: '/mission',
      color: 'heritage-forest',
    },
    {
      title: t('index.card.values'),
      description: t('index.card.values_desc'),
      icon: Heart,
      href: '/values',
      color: 'heritage-bronze',
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <SEO title={"Mandjara Heritage | Patrimoine Bamoun, Nso', Bafia"} description={"Préserver et transmettre le patrimoine culturel des peuples Mandjara — Bamoun, Nso' et Bafia. Organisation internationale basée au Canada."} />
      <main>
        <HeroSection />

        {/* Vœux 2027 */}
        <section aria-label={language === 'fr' ? 'Meilleurs vœux 2027' : 'Best wishes for 2027'} className="py-16 lg:py-24 bg-heritage-sand/40">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.figure
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-5xl mx-auto"
            >
              <a
                href={voeux2027.url}
                target="_blank"
                rel="noreferrer"
                className="block shadow-heritage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold focus-visible:ring-offset-4"
                aria-label={language === 'fr' ? 'Ouvrir le message de vœux 2027 en grand' : 'Open the 2027 greetings message in full size'}
              >
                <img
                  src={voeux2027.url}
                  alt={language === 'fr'
                    ? "Meilleurs vœux 2027 d’International Mandjara Heritage — message de Dre Laurentine Mouchingam Mefire Nguwuo' Petuenju', fondatrice et présidente"
                    : "Best wishes for 2027 from International Mandjara Heritage — message from Dr. Laurentine Mouchingam Mefire Nguwuo' Petuenju', founder and president"}
                  width={1440}
                  height={1920}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
                />
              </a>
              <figcaption className="text-center text-sm text-muted-foreground mt-4">
                {language === 'fr' ? 'Cliquez sur le visuel pour l’agrandir.' : 'Click the image to enlarge it.'}
              </figcaption>
            </motion.figure>
          </div>
        </section>

        {/* Quick Navigation Cards */}
        <section className="py-24 lg:py-32 bg-gradient-to-b from-background to-heritage-sand/30">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-heritage-gold/10 text-heritage-gold text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                {t('index.explore_badge')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                {t('index.explore_title')} <span className="text-heritage-gold">{t('index.explore_title_highlight')}</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {t('index.explore_subtitle')}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={section.href} className="block h-full">
                    <div className="card-heritage group p-8 h-full flex flex-col hover:border-heritage-gold/30 transition-all duration-300">
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-${section.color}/10 text-${section.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <section.icon className="w-7 h-7" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                        {section.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-4">
                        {section.description}
                      </p>
                      <div className="flex items-center text-heritage-gold font-medium text-sm group-hover:gap-3 gap-2 transition-all duration-300">
                        {t('index.learn_more')}
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Team & Contact CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-16 grid md:grid-cols-2 gap-6"
            >
              <Link to="/team" className="block">
                <div className="relative overflow-hidden rounded-2xl bg-heritage-earth p-8 lg:p-10 group hover:shadow-heritage transition-all duration-300">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-heritage-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl lg:text-3xl font-bold text-heritage-cream mb-3">
                      {t('index.team_title')}
                    </h3>
                    <p className="text-heritage-cream/70 mb-6">
                      {t('index.team_desc')}
                    </p>
                    <div className="flex items-center text-heritage-gold font-medium group-hover:gap-3 gap-2 transition-all duration-300">
                      {t('index.team_link')}
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>

              <Link to="/contact" className="block">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-heritage-gold to-heritage-terracotta p-8 lg:p-10 group hover:shadow-heritage transition-all duration-300">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl lg:text-3xl font-bold text-heritage-cream mb-3">
                      {t('index.join_title')}
                    </h3>
                    <p className="text-heritage-cream/90 mb-6">
                      {t('index.join_desc')}
                    </p>
                    <div className="flex items-center text-heritage-cream font-medium group-hover:gap-3 gap-2 transition-all duration-300">
                      {t('index.join_link')}
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
