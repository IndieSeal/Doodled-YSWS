import '../../css/dashboard/Bar.css'
import { logo, logo_black, astronaut_gravity, ink_waves_vert } from '../../assets/assets'
import { GetUser } from './Account';
import '../../css/Hero.css'
import '../../css/Animation.css'

function Bar() {
  const [user, setUser] = GetUser();
  
  return (
    <div className='flex flex-row shrink-0 h-dvh sticky top-0 z-10'>
      <div className='sidebar'>
        <a className='logo' href={import.meta.env.BASE_URL}><img src={logo}/></a>
        <nav>
          <a href="#home">
            <img src={astronaut_gravity} className='sidebar-image'/>
          </a>
          <a href="#projects">
            <img src={astronaut_gravity} className='sidebar-image'/>
          </a>
          <a href="#community">
            <img src={astronaut_gravity} className='sidebar-image'/>
          </a>
          <a href="#prizes">
            <img src={astronaut_gravity} className='sidebar-image'/>
          </a>
        </nav>
        {/* user && user.avatar && <a href='#account'><img src={user.avatar} className='profile'/></a> */}
      </div>

      <div className="relative -ml-px h-full w-[6em] -mr-[3.5em] overflow-hidden pointer-events-none hidden md:block">
        <div className="ink-drip vert" style={{'--ink-path': `url(${ink_waves_vert})`}}/>
      </div>
    </div>
  );
}

export default Bar