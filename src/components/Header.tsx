import '../css/Header.css'
import { logo } from '../assets/assets';

export const RSVP_HREF = 'https://rsvp.soon.it/doodled-ysws';

function Header() {
  const heroHref = '#hero';
  const aboutHref = '#about';
  const animationHref = '#animation';
  const faqHref = '#faq';

  return (
    <section className='text-fluid flex flex-col mx-auto mb-12 text-lg'>
      <header className='aboutSection'>
        <a href={heroHref} className='h-full'>
          <img src={logo} className='h-full'></img>
        </a>
        <div className='join-us gap-4 md:gap-8 max-md:hidden'>
          <a className='no-decoration' href={aboutHref}>ABOUT</a>
          <a className='no-decoration' href={animationHref}>ANIMATION</a>
          <a className='no-decoration' href={faqHref}>FAQ</a>
          {/*<a className='no-decoration' href={RSVP_HREF} target='_blank'>RSVP</a>*/}
        </div>
      </header>
    </section>
  );
}

export default Header