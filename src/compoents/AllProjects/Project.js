import './style.css';

export default function Project({imgTite,link ,title,dis }){
    return(
        <div className='Contact' >
            <div className='Project' >
                <img src={imgTite} />
                <div className="text" >
                    <a className="title">{title}</a>
                    <a className="Enter"  href={link} >دخول</a>
                </div>
                <p>{dis}</p>

            </div>
            
    </div>
    )
}