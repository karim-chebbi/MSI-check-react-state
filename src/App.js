import React, { Component } from 'react'
import NavBar from './components/NavBar';
import Profile from './components/Profile';
import { Button } from 'react-bootstrap';

export default class App extends Component {
  // state init
  constructor(props) {
    super(props)
    this.state = {
      show: false
    }
  }

  // toggle method
  toggle = () => {
    this.setState({show: !this.state.show})
  }
  render() {
    return (
      <div>
        <NavBar course="React State" />
        <div className='d-flex container justify-content-center mt-3'>
          <Button onClick={this.toggle} variant="outline-dark">{this.state.show ? "Hide" : "Show"}</Button>
        </div>
        {this.state.show && <Profile checkpoint="state" /> }
      </div>
    );
  }
}
