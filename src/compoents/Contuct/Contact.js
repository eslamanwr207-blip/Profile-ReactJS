import { useRef } from "react";
import { Container } from "react-bootstrap";
import { firebase } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

import './Contact.css'


export default function Contact(){

    const emailMessge = useRef();
    const messgeMesge = useRef();

    const ref = collection(firebase, 'messges');


    const handleSave = (e) =>{
        e.preventDefault();
        
        let messges = {
            email: emailMessge.current.value,
            dis: messgeMesge.current.value,



        }

        try{
            addDoc(ref,messges)
        }catch(e){
            console.log(e);
            
        }
    }

    function reload(){
        setTimeout(()=>{
            window.location.reload()
        }, 1000)
    }

    return(
        <Container>
            <div id="contact" className="Contact" >
                <div className="Conact1" >
                    <div className="title" >
                        <h1>تولصل معنا</h1>
                    </div>
                    <p>
                        يسعدنا دائمًا تواصلكم معنا. الرجاء كتابة بريدك الإلكتروني ورسالتك وسنقوم بالرد في أقرب وقت.
                    </p>
                    <form onSubmit={handleSave} className="form" >
                        <div className="AEmail" >
                            <p>البريد الإلكتروني</p>
                            <input className="email" type="email" ref={emailMessge} />
                        </div>
                        <div className="Amessage" >
                            <p>رسالتك</p>
                            <input className="message" type="text" ref={messgeMesge} />
                        </div>
                        <button onClick={reload} type="submit" >ارسال</button>
                    </form>
                </div>
                
                <div className="Contact2" >
                    <img src="mail3.png" />
                </div>

            </div>
            
        </Container>
    )
}