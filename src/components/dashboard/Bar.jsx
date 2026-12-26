import '../../css/dashboard/Bar.css'
import { logo, logo_black } from '../../assets/assets'
import { GetUser } from './Account';

function Bar() {
  const [user, setUser] = GetUser();
  
  return (
    <div className='sidebar'>
      <img src={logo}/>
      <nav>
        <a>Home</a>
        <a>My projects</a>
        <a>Community</a>
        <a>Prizes</a>
      </nav>
      { user && user.avatar && <a href='/Account'><img src={user.avatar} className='profile'/></a> }
    </div>
  );
}

export default Bar