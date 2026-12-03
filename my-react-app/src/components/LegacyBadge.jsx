import React, { Component } from 'react';
import headerStyles from './Header.module.css';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { campus: "Magallanes, Makati City" };
  }

  render() {
    return (
      <span className={headerStyles.legacyBadge} title="Official Student Status">
        2nd Year BSIT • Asia Pacific College (APC) ({this.state.campus})
      </span>
    );
  }
}

export default LegacyBadge;
