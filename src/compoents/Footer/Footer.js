import './Footer.css'

import { Container } from 'react-bootstrap'
export default function Footer(){
    return(
        <Container className='footer' >
                <div className='PerIcons' >
                    <a href='#'  ><img className='PerIcon' src='linkedin.png' /></a>
                    <a href='#'  ><img className='PerIcon' src='github.png' /></a>
                    <a href='#'  ><img className='PerIcon' src='face.png' /></a>
                    <a href='#'  ><img className='PerIcon' src='mail.webp' /></a>
                </div>
        </Container>
    )
}