export default function HeaderComponent(){
    return(
         <header>
          <div className="logo">LOGO</div>
          <nav>
            <ul>
              <li>
                <a href="/">home</a>
              </li>
              <li>
                <a href="/about">about</a>
              </li>
              <li>
                <a href="/pricing">pricing</a>
              </li>
              <li>
                <a href="/contact">contact</a>
              </li>
            </ul>
          </nav>
        </header>
    );
}