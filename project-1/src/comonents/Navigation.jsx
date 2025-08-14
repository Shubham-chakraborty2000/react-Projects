function Navigation() {
  // const Nav=["Menu","Location",""]
  return (
    <div>
      <nav className="container" >
        <div className="logo">
          <img src="/images/brand_logo.png" alt="logo" />
        </div>
        <ul>
          <li herf="#">Menu</li>
          <li herf="#">Location</li>
          <li herf="#">About</li>
          <li herf="#">Contact</li>
        </ul>
        {/* <ul>
          {Nav.map((Nav,index)=>(
            <li key={index}>{Nav}</li>
          ))}
        </ul> */}
        <button>login</button>
      </nav>
    </div>
  );
}
export default Navigation;
