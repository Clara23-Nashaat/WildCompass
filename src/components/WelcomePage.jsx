import React from 'react';
import './WelcomePage.css';

import heroAdventure from '../assets/welcome-banner.png';
import aboutCollage from '../assets/welcome-about-collage.png';
import testimonialsBg from '../assets/testimonials-bg.png';
import ctaBannerBg from '../assets/cta-banner-bg.png';

import avatarMiral from '../assets/avatar-miral.png';
import avatarJulia from '../assets/avatar-julia.png';
import avatarOmar from '../assets/avatar-omar.png';
import avatarSara from '../assets/avatar-sara.png';

import iconOutdoor from '../assets/icon-outdoor.svg';
import iconCommunity from '../assets/icon-community.svg';
import iconSkills from '../assets/icon-skills.svg';
import iconTrips from '../assets/icon-trips.svg';

import iconExplore from '../assets/icon-explore.svg';
import iconSupportCommunity from '../assets/icon-support-community.svg';
import iconBuildSkills from '../assets/icon-build-skills.svg';
import iconDifference from '../assets/icon-difference.svg';
import iconStars from '../assets/icon-stars.svg';
import iconSparkle from '../assets/icon-sparkle.svg';
import arrowRightWhite from '../assets/arrow-right-white.svg';
import arrowRightGreen from '../assets/arrow-right-green.svg';

const topHighlights = [
  {
    id: 'activities',
    title: 'Outdoor Activities',
    subtitle: 'Hiking, camping & exploration',
    icon: iconOutdoor,
  },
  {
    id: 'community',
    title: 'Scouting Community',
    subtitle: 'Connect with like-minded adventures',
    icon: iconCommunity,
  },
  {
    id: 'skills',
    title: 'Skills Development',
    subtitle: 'Learn, survival, navigation & more',
    icon: iconSkills,
  },
  {
    id: 'trips',
    title: 'Adventure Trips',
    subtitle: 'Guided trips across nature',
    icon: iconTrips,
  },
];

const whyChooseCards = [
  {
    id: 'explore',
    title: 'Explore More',
    description: 'Discover new trails, destinations, and outdoor experiences.',
    icon: iconExplore,
    iconClass: 'icon-explore',
  },
  {
    id: 'community',
    title: 'Be Part Of a Community',
    description: 'Join a supportive network of scouts and outdoor lovers.',
    icon: iconSupportCommunity,
    iconClass: 'icon-community-card',
  },
  {
    id: 'skills',
    title: 'Build Skills',
    description: 'Learn hands-on skills for navigation, camping, and leadership.',
    icon: iconBuildSkills,
    iconClass: 'icon-skills-card',
  },
  {
    id: 'difference',
    title: 'Make a Difference',
    description: 'Contribute to Conservation and local community projects.',
    icon: iconDifference,
    iconClass: 'icon-difference-card',
  },
];

const testimonials = [
  {
    id: 'miral',
    name: '-Miral',
    quote: 'We put our budget and camp details, they told us what to buy for our camp.',
    avatar: avatarMiral,
  },
  {
    id: 'julia',
    name: '-Julia',
    quote: 'We were missing camp supplies, we bought all we needed from website,',
    avatar: avatarJulia,
  },
  {
    id: 'omar',
    name: '-Omar',
    quote: 'They taught us all the knots step by step inside the camp',
    avatar: avatarOmar,
  },
  {
    id: 'sara',
    name: '-Sara',
    quote: 'We wanted a special fire type, they taught us how to make it safely.',
    avatar: avatarSara,
  },
];

function WelcomePage({ onGetStarted }) {
  return (
    <div className="welcome-page">
      <section className="welcome-hero">
        <div
          className="welcome-hero-bg"
          style={{ backgroundImage: `url(${heroAdventure})` }}
        />

        <div className="welcome-hero-content">
          <span className="welcome-kicker">EXPLORE . LEARN . BELONG</span>
          <h1 className="welcome-title">
            Your Next Adventure
            <br />
            Starts Here
          </h1>

          <p className="welcome-subtitle">
            <img src={iconSparkle} alt="" className="welcome-sparkle" />
            <span>Join Scouts and be bar a part of a community love the outdoors</span>
          </p>

          <button
            type="button"
            className="welcome-primary-btn"
            onClick={onGetStarted}
          >
            <span>Get Started</span>
            <img src={arrowRightWhite} alt="" className="welcome-btn-arrow" />
          </button>
        </div>
      </section>

      <section className="welcome-highlights-wrapper">
        <div className="welcome-highlights-card">
          {topHighlights.map((item, index) => (
            <React.Fragment key={item.id}>
              <div className="welcome-highlight-item">
                <div className="welcome-highlight-icon">
                  <img src={item.icon} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
              {index < topHighlights.length - 1 && (
                <div className="welcome-highlight-divider" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="welcome-about-section">
        <div className="welcome-about-left">
          <div className="welcome-collage-single">
            <img
              src={aboutCollage}
              alt="About Scouts Collage"
              className="welcome-collage-img"
            />
          </div>

          <div className="welcome-about-copy">
            <span className="welcome-about-tag">ABOUT SCOUTS</span>
            <h2>More Than a Scout Group</h2>
            <p>
              WildCompass is a community for curious minds, adventure seekers,
              and future leaders. Explore new skills, make friends, and grow
              together.
            </p>
          </div>
        </div>

        <div className="welcome-about-right">
          <h2 className="welcome-section-heading">
            Why Choose Scouts? Your Adventure, Our Support
          </h2>

          <div className="welcome-why-grid">
            {whyChooseCards.map((card) => (
              <div key={card.id} className="welcome-why-card">
                <div className={`welcome-why-icon ${card.iconClass}`}>
                  <img src={card.icon} alt={card.title} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="welcome-testimonials-section">
        <div
          className="welcome-testimonials-banner"
          style={{ backgroundImage: `url(${testimonialsBg})` }}
        >
          <div className="welcome-testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="welcome-testimonial-card">
                <div className="welcome-stars" aria-label="5 stars">
                  <img src={iconStars} alt="5 stars" />
                </div>
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="welcome-avatar"
                />
                <p className="welcome-quote">{t.quote}</p>
                <span className="welcome-author">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="welcome-cta-section">
        <div
          className="welcome-cta-banner"
          style={{ backgroundImage: `url(${ctaBannerBg})` }}
        >
          <div className="welcome-cta-content">
            <div className="welcome-cta-text">
              <h2>Ready to Begin?</h2>
              <p>Join WildCompass today and start your journey!</p>
            </div>

            <button
              type="button"
              className="welcome-join-btn"
              onClick={onGetStarted}
            >
              <span>Join now</span>
              <img src={arrowRightGreen} alt="" className="welcome-join-arrow" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WelcomePage;