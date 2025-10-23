import { Container } from 'react-bootstrap';
import Project from './Project';

export default function Contact(){

    const web1 = 'projects/profile.png';
    const web2 = 'projects/onlineshop.png';
    const web3 = 'projects/movie_info.png';
    const web4 = 'projects/fM_delivery.png';
    const web5 = 'projects/ddb.png';
    const web6 = 'projects/todolist.png'

  const titles = {
    profile: 'موقع شخصي',
    onlineshop: 'متجر إلكتروني',
    moviesinfo: 'معلومات عن الأفلام',
    fM_delivery: 'توصيل طعام',
    ddb: 'صحيفة DDB',
    todolist: 'قائمة مهام',
  };

    
    const links = {
        profile: 'https://profile-e6eae.web.app',
        onlineshop: 'https://onlineshop3221.42web.io',
        moviesinfo: 'https://infmovies-21f27.web.app',
        fM_delivery: 'https://online--shop.42web.io',
        ddb: 'https://ddb.ct.ws',
        todolist: 'https://t0d0list207.42web.io',

    }
  const dis = {
    profile:
      'موقع شخصي يعرض أعمالي وخدماتي كمطور واجهات أمامية متخصص في تصميم وتطوير تجارب ويب مبتكرة وجذابة لتحسين تجربة المستخدم وتلبية احتياجات العملاء.',
    onlineshop:
      'موقع تسوق يعرض مجموعة متنوعة من المنتجات، ويوفر تجربة تسوق سلسة وممتعة تلبي احتياجات العملاء عبر فئات متعددة من الإلكترونيات والموضة إلى المستلزمات المنزلية ومنتجات الجمال.',
    moviesinfo:
      'موقع يقدم معلومات شاملة عن الأفلام، بما في ذلك أحدث الإصدارات والتقييمات والمراجعات والعروض الدعائية، لمساعدة عشاق السينما في اكتشاف أفلام جديدة واختيار الأفضل للمشاهدة.',
    fM_delivery:
      'موقع ثنائي اللغة متطور واحترافي مصمم لعرض المنتجات أو الخدمات أو المحتوى بشكل أنيق. يوفر تجربة استخدام سلسة وبديهية باللغتين العربية والإنجليزية ليصل إلى جمهور أوسع.',
    ddb:
      'صحيفة رقمية متعددة اللغات حديثة تقدم الأخبار والمقالات والمحتوى المتعمق بطريقة منظمة وسهلة الوصول. تدعم ثلاث لغات وتوفر تجربة قراءة سلسة لجمهور متنوع من ثقافات ومناطق مختلفة.',
    todolist:
      'TDL هو موقع بسيط وسهل الاستخدام لإدارة المهام اليومية، يساعد المستخدمين على تنظيم أنشطتهم بكفاءة. بواجهة بديهية، يتيح إنشاء وتعديل وتتبع المهام بسهولة، مما يضمن إنتاجية أفضل وإدارة وقت فعالة للأفراد والفرق.',
  };
    
    return(
        <div id='allprojects' className='AContent' >
            <h1>All Projects</h1>
            <div  className='Projects' >
                <Project title={titles.profile} imgTite={web1} link={links.profile} dis={dis.profile} />
                <Project title={titles.onlineshop} imgTite={web2} link={links.onlineshop} dis={dis.onlineshop} />
                <Project title={titles.moviesinfo} imgTite={web3} link={links.moviesinfo} dis={dis.moviesinfo} />
                <Project title={titles.fM_delivery} imgTite={web4} link={links.fM_delivery} dis={dis.fM_delivery} />
                <Project title={titles.ddb} imgTite={web5} link={links.ddb} dis={dis.ddb} />
                <Project title={titles.todolist} imgTite={web6} link={links.todolist} dis={dis.todolist} />
            </div>

        </div>
    )
}