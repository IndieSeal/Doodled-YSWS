import '../../css/dashboard/Bar.css'
import { logo, logo_black, hc_left_bw, community, doobloon, homeReal, home, projects, ink_waves, ink_waves_vert } from '../../assets/assets'
import { GetUser } from './Account';
import '../../css/Hero.css'
import '../../css/Animation.css'

function Bar({page}) {
  const [user, setUser] = GetUser();
  const cls = (hash) => `sidebar-image ${page===hash ? '' : 'inactive'}`;
  
  return (
    <div className='flex flex-col md:flex-row shrink-0 max-md:w-auto md:h-dvh sticky top-0 z-10'>
      <div className='sidebar'>
        <nav>
          <a href={import.meta.env.BASE_URL} className='md:my-8'>
            <img src={logo} className='sidebar-logo'/>
          </a>
          <a href="#home">
            <img src={home} className={cls('#home')} style={{ '--icon-scale': 1.3 }}/>
          </a>
          <a href="#projects">
            <img src={projects} className={cls('#projects')}/>
          </a>
          <a href="#community">
            <img src={community} className={cls('#community')} style={{ '--icon-scale': 1.6 }}/>
          </a>
          <a href="#prizes">
            <img src={doobloon} className={cls('#prizes')}/>
          </a>
        </nav>
      </div>

      <div className="relative -ml-px h-full w-[6em] -mr-[3.5em] overflow-hidden pointer-events-none hidden md:block">
        <div className="ink-drip vert" style={{'--ink-path': `url(${ink_waves_vert})`}}/>
      </div>
      <div className="hidden -mt-[1.5em] max-md:flex w-full h-[5em] md:h-[12.75em] overflow-hidden pointer-events-none">
        <div className="ink-drip" style={{'--ink-path': `url(${ink_waves})`}}/>
      </div>
    </div>
  );
}

export default Bar