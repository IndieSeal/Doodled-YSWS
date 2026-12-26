import '../../css/dashboard/Bar.css'
import { logo, logo_black } from '../../assets/assets'
import { GetUser } from './Account';

function Bar() {
  const [user, setUser] = GetUser();
  
  return (
    <div className='sidebar'>
      <a href={import.meta.env.BASE_URL}><img src={logo}/></a>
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