import React, { Component } from 'react'
import { Button, Card } from 'react-bootstrap';

export default class Profile extends Component {
    // state init
    constructor(props) {
        super(props)
        this.state = {
          person: {
            fullName: "John Doe",
            bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            imgSrc:
              "https://static.vecteezy.com/system/resources/thumbnails/029/271/062/small_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg",
            profession: "Software Engineer",
          },
          count: 0,
          time: 0
        };
    }

    // increment count method
    increment = () => {
        this.setState({count : this.state.count + 1})
    }

    // mounting
    componentDidMount() {
        console.log("Component mounted");
        setInterval(() => {
            this.setState({time: this.state.time + 1})
        }, 1000)
    }

    // updating
    componentDidUpdate() {
        console.log("Component updated");
    }

    // unmounting
    componentWillUnmount() {
        console.log("Component will unmount")
    }
  render() {
    return (
      <div className="d-flex container justify-content-center mt-2">
        <Card style={{ width: "18rem" }}>
          <Card.Img variant="top" src={this.state.person.imgSrc} />
          <Card.Body>
            <Card.Title>{this.state.person.fullName}</Card.Title>
            <Card.Text>{this.state.person.bio}</Card.Text>
 
              <h5>{this.state.person.profession}</h5>
            <div>
                <h3>Count: {this.state.count}</h3>
            </div>
            <Button onClick={this.increment} variant="primary">Increment</Button>
            <h4 className='text-center mt-2'>
                {this.state.time} Sec ...
            </h4>
            <p>{this.props.checkpoint}</p>
          </Card.Body>
        </Card>
      </div>
    );
  }
}
