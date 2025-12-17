import * as React from 'react'; 

export default React.memo(function Sidebar() {
  return (
    <aside className="sidebar">
    <img className="logo" src="/tapfiliate.webp" alt="" />
    <div className="sidebar-links">
      <a className="active" href="">Dashboard</a>
      <a href="">Companies 	<img src="/righticon.png" alt="" /></a>
      <a href="">Income 	<img src="/righticon.png" alt="" /></a>
    </div>
    </aside>
  );
})

