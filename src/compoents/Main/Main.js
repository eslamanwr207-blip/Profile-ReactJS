import './Main.css';
import { Container } from 'react-bootstrap';

export default function Main(){
    return(
    <Container dir="rtl">
      <div id="home" className="Main">
        <img className="PerImg" src="me.jpg" alt="صورة شخصية" />

        <div className="Main_Ch">
          <div className="Main1">
            <h1 className="PerTitle">مطور واجهات أمامية باستخدام React.js</h1>
            <p className="PerDes">
أنا إسلام أنور، Front-End Developer ( مطوّر واجهات أمامية ) شغوف يمتلك خبرة قوية في إنشاء واجهات ويب حديثة، متجاوبة، وسهلة الاستخدام. أتخصص في HTML وCSS وJavaScript مع إتقان متقدم لإطار React.js، مما يمكّنني من تطوير تطبيقات ديناميكية وقابلة للتوسع. بالإضافة إلى ذلك، لدي خبرة في تطوير تطبيقات الباك إند باستخدام Laravel وربطها بالواجهات الأمامية لخلق تجربة متكاملة وسلسة للمستخدم. أركز دائمًا على تقديم تجارب مستخدم سلسة، وحلول تصميم مبتكرة، وكود نظيف وسهل الصيانة. بفضل دقة الملاحظة والرغبة المستمرة في التعلم، أسعى لتحويل الأفكار إلى منتجات رقمية مميزة تحقق أهداف الأعمال وتلبي احتياجات المستخدمين.
            </p>
            <div className="PerIcons">
              <a href="#">
                <img className="PerIcon" src="linkedin.png" alt="لينكدإن" />
              </a>
              <a href="#">
                <img className="PerIcon" src="github.png" alt="جيت هب" />
              </a>
              <a href="#">
                <img className="PerIcon" src="face.png" alt="فيسبوك" />
              </a>
              <a href="#">
                <img className="PerIcon" src="mail.webp" alt="البريد الإلكتروني" />
              </a>
            </div>
          </div>
          <div className="Main2">
            <img src="frontend_webdeveloper.jpg" alt="مطور واجهات أمامية" />
          </div>
        </div>
        
      </div>
    </Container>
    )
}