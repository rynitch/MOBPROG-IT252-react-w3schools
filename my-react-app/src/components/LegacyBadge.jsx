import React, { Component } from 'react'; 
 
class LegacyBadge extends Component { 
  constructor(props) { 
    super(props); 
    this.state = { campus: "Magallanes, Makati City" }; 
  } 
 
  render() { 
    return ( 
      <div className="apc-banner" title="Official Student Status"> 
        <p>2nd Year BSIT • Asia Pacific College (APC) ({this.state.campus})</p> 
      </div> 
    ); 
  } 
} 
 
export default LegacyBadge; 
 
