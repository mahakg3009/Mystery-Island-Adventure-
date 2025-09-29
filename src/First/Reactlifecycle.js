import React, { Component } from 'react'

export class Reactlifecycle extends Component {
      constructor(){
        super();
        this.state={
            value:0
        }
      }
      componentDidMount(){
        console.log("React Component Initialization"); //will get called just by creating
      }
      componentDidUpdate(){
        console.log("Data value update",this.state.value);
      }
      componentWillUnmount(){
        console.log("This will remove"); //when component doesnt get create then this will get executed
      }
  render() {
    return (
      <div>
        <h1>{this.state.value}</h1>
        <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>
      </div>
    )
  }
}

export default Reactlifecycle
