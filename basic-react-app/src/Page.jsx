
import './Page.css'
import Form from './Form'

export default function Page(){
    return <>
    
    <nav class="navbar">
        <div class="logo">MyLogo</div>
        <div class="menu-toggle" id="mobile-menu">
          
        </div>
        <ul class="nav-list">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </nav>



<div className="con">

    my Contact
</div>

<div className='gg'>

  <Form/>
</div>













    
    
    
    
    </>
}