import { GetUser } from './Account';
import '../../css/dashboard/Projects.css';
import { logo_black } from '../../assets/assets';

function Projects() {
    const [user, setUser] = GetUser();

    if (!user) return null;
    return (
        <div className='flex flex-row gap-4 overflow-hidden'>
            <GetProject/>
            <GetProject/>
            <GetProject/>
        </div>
  );
}

function GetProject(){
    return (
        <div className='w-full'>
            <div className='project sketchy-border'>
                <img src={logo_black}/>
                <div className='padded'>
                    <b>The title of this project</b>
                    <p>My wonderfully long description, this should probably take all the space and shorten when it gets extremely long</p>
                </div>
            </div>
        </div>
  );
}

export default Projects